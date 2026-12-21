// Verifica index.html, componentes.html y las páginas de ejemplos/ en Chrome: axe (WCAG 2.1 A/AA),
// desbordamiento en móvil, alto de la cabecera y aviso de cookies.
// Guarda capturas en tools/verificar/out/. Sale con 1 si algo falla.
import { createServer } from "node:http";
import { readFile, mkdir, readdir } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const RAIZ = fileURLToPath(new URL("../../", import.meta.url));
const SALIDA = join(RAIZ, "tools/verificar/out");
const PAGINAS = process.argv.slice(2).length
  ? process.argv.slice(2)
  : [
      "index.html",
      "componentes.html",
      ...(await readdir(join(RAIZ, "ejemplos"))).filter((f) => f.endsWith(".html")).map((f) => `ejemplos/${f}`),
    ];
const LIMITE_MS = 120_000;
const TIPOS = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml" };

const servidor = createServer(async (req, res) => {
  const ruta = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^\/+/, "");
  if (ruta.startsWith("..")) return res.writeHead(403).end();
  let cuerpo;
  try {
    cuerpo = await readFile(join(RAIZ, ruta));
  } catch {
    return res.writeHead(404).end();
  }
  res.writeHead(200, { "content-type": TIPOS[extname(ruta)] ?? "application/octet-stream" });
  res.end(cuerpo);
});
await new Promise((ok) => servidor.listen(0, "127.0.0.1", ok));
const base = `http://127.0.0.1:${servidor.address().port}/`;
const axe = await readFile(join(RAIZ, "node_modules/axe-core/axe.min.js"), "utf8");
await mkdir(SALIDA, { recursive: true });

let navegador;
const temporizador = setTimeout(async () => {
  console.error(`Tiempo agotado (${LIMITE_MS / 1000} s)`);
  await navegador?.close().catch(() => {});
  process.exit(2);
}, LIMITE_MS);

let fallos = 0;
try {
  navegador = await chromium.launch({ channel: "chrome", headless: true });
  for (const pagina of PAGINAS) {
    const nombre = pagina.replace(/[/.]/g, "-");
    for (const [modo, opciones] of [
      ["escritorio", { viewport: { width: 1440, height: 900 } }],
      ["movil", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }],
    ]) {
      const contexto = await navegador.newContext(opciones);
      const p = await contexto.newPage();
      const errores = [];
      p.on("pageerror", (e) => errores.push(e.message));
      await p.goto(base + pagina, { waitUntil: "networkidle" });

      const datos = await p.evaluate(() => {
        const franja = document.querySelector(".cp-cabecera");
        const cookies = document.querySelector("[data-cp-cookies]");
        const botones = cookies ? [...cookies.querySelectorAll("button")] : [];
        const caja = (el) => el.getBoundingClientRect();
        return {
          anchoDocumento: document.documentElement.scrollWidth,
          anchoVentana: window.innerWidth,
          franja: franja ? Math.round(caja(franja).height) : null,
          cookiesVisible: cookies ? !cookies.hidden : false,
          cookiesBotones: botones.map((b) => ({
            texto: b.textContent.trim(),
            clase: b.className,
            alto: Math.round(caja(b).height),
            ancho: Math.round(caja(b).width),
          })),
          paginaActual: document.querySelector('[aria-current="page"]')?.textContent.trim() ?? null,
        };
      });

      await p.addScriptTag({ content: axe });
      const axeRes = await p.evaluate(() =>
        window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] }),
      );
      await p.screenshot({ path: join(SALIDA, `${nombre}-${modo}.png`), fullPage: true });

      // Formularios: enviar vacío y comprobar el estado de error
      let formulario = null;
      if (await p.locator("[data-cp-formulario]").count()) {
        await p.locator('[data-cp-formulario] [type="submit"]').first().click();
        formulario = await p.evaluate(() => {
          const resumen = document.querySelector("[data-cp-resumen-errores]");
          const invalidos = [...document.querySelectorAll('[aria-invalid="true"]')];
          return {
            foco: document.activeElement === resumen,
            enlaces: resumen?.querySelectorAll("a").length ?? 0,
            titulo: document.title.startsWith("Error:"),
            mensajes: document.querySelectorAll(".cp-mensaje-error").length,
            descritos: invalidos.every((c) => (c.getAttribute("aria-describedby") ?? "").includes("-error")),
            anchoDocumento: document.documentElement.scrollWidth,
          };
        });
        const axeError = await p.evaluate(() =>
          window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] }),
        );
        formulario.axe = axeError.violations;
        await p.screenshot({ path: join(SALIDA, `${nombre}-${modo}-error.png`), fullPage: true });
      }

      const problemas = [];
      // En móvil el navegador ensancha la ventana de diseño si algo desborda,
      // así que se compara con el ancho configurado, no con innerWidth.
      const anchoEsperado = opciones.viewport.width;
      if (datos.anchoDocumento > anchoEsperado || datos.anchoVentana > anchoEsperado)
        problemas.push(`desborda: ${Math.max(datos.anchoDocumento, datos.anchoVentana)} > ${anchoEsperado}`);
      // Cabecera completa (emblema, utilidades, menú y remate): 120 px en escritorio, 80 px en móvil con el menú cerrado
      const limite = modo === "escritorio" ? 120 : 80;
      if (datos.franja !== null && datos.franja > limite) problemas.push(`cabecera ${datos.franja} px > ${limite}`);
      if (datos.cookiesVisible) {
        const [aceptar, rechazar] = datos.cookiesBotones;
        if (!rechazar) problemas.push("cookies sin Rechazar");
        else if (aceptar.clase !== rechazar.clase || aceptar.alto !== rechazar.alto)
          problemas.push("Aceptar y Rechazar no tienen el mismo peso");
      }
      for (const v of axeRes.violations) problemas.push(`axe ${v.id} (${v.impact}): ${v.nodes.length} nodo(s)`);
      for (const e of errores) problemas.push(`error JS: ${e}`);
      if (formulario) {
        if (!formulario.foco) problemas.push("el resumen de errores no recibe el foco");
        if (!formulario.enlaces) problemas.push("el resumen de errores no tiene enlaces");
        if (formulario.enlaces !== formulario.mensajes) problemas.push(`resumen ${formulario.enlaces} enlaces, campos ${formulario.mensajes} mensajes`);
        if (!formulario.titulo) problemas.push('el título no empieza por "Error:"');
        if (!formulario.descritos) problemas.push("hay campos inválidos sin aria-describedby al error");
        if (formulario.anchoDocumento > opciones.viewport.width) problemas.push("con errores, la página se ensancha");
        for (const v of formulario.axe) problemas.push(`axe con errores ${v.id} (${v.impact}): ${v.nodes.length} nodo(s)`);
      }
      fallos += problemas.length;

      console.log(`\n${pagina} · ${modo}`);
      console.log(`  cabecera ${datos.franja} px · ancho ${datos.anchoDocumento}/${datos.anchoVentana} · actual "${datos.paginaActual}"`);
      console.log(`  cookies ${datos.cookiesVisible ? datos.cookiesBotones.map((b) => `${b.texto} ${b.ancho}x${b.alto}`).join(" | ") : "ocultas"}`);
      if (formulario) console.log(`  formulario vacío: ${formulario.enlaces} errores en el resumen, foco ${formulario.foco ? "sí" : "no"}, título ${formulario.titulo ? "sí" : "no"}`);
      console.log(`  axe: ${axeRes.violations.length} violaciones, ${axeRes.passes.length} reglas superadas, ${axeRes.incomplete.length} a revisar a mano${axeRes.incomplete.length ? ` (${axeRes.incomplete.map((r) => r.id).join(", ")})` : ""}`);
      console.log(problemas.length ? problemas.map((x) => `  FALLO ${x}`).join("\n") : "  OK");
      await contexto.close();
    }
  }
} finally {
  clearTimeout(temporizador);
  await navegador?.close().catch(() => {});
  servidor.close();
}
process.exit(fallos ? 1 : 0);
