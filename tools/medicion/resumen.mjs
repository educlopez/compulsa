// Agrega tools/medicion/out/*.json en docs/mediciones.md y out/resumen.json.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const OUT = join(here, "out");
const DOC = join(here, "..", "..", "docs", "mediciones.md");

const files = (await readdir(OUT)).filter((f) => f.endsWith(".json") && f !== "resumen.json");
const rows = [];
for (const f of files) rows.push(JSON.parse(await readFile(join(OUT, f), "utf8")));
const order = JSON.parse(await readFile(join(here, "ministerios.json"), "utf8")).map((s) => s.id);
rows.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));

const mb = (n) => (n / 1e6).toFixed(1).replace(".", ",");
const cms = (h) => Object.entries(h || {}).filter(([k, v]) => k !== "generator" && v === true).map(([k]) => k).join(", ") || h?.generator || "?";
const openSans = (faces) => faces.filter((f) => /open.?sans/i.test(f));

const summary = rows.map((r) => {
  const d = r.escritorio || {};
  const m = r.movil || {};
  return {
    id: r.id,
    nombre: r.nombre,
    url: d.finalUrl || r.url,
    ok: !!(d.ok && d.status && d.status < 400),
    status: d.status,
    franjaEscritorio: d.bandPx?.height ?? d.band?.height ?? null,
    franjaPorCss: !d.bandPx && !!d.band,
    logoAncho: d.logo?.width ?? null,
    menuIzq: d.nav?.left ?? null,
    menuDer: d.nav?.right ?? null,
    menuFilas: d.nav?.rows ?? null,
    menuMarcaActual: d.nav?.current ?? null,
    fuentes: d.fontFaces?.length ?? null,
    nombresOpenSans: openSans(d.fontFaces || []),
    tamanosTexto: d.text?.sizes ?? null,
    coloresTexto: d.text?.colors ?? null,
    estilosBoton: d.buttonStyles ?? null,
    pesoMB: d.totalBytes ? Number(mb(d.totalBytes).replace(",", ".")) : null,
    recursoMasPesado: d.heaviest?.[0] ? { url: d.heaviest[0].url, bytes: d.heaviest[0].bytes } : null,
    cookies: d.cookies?.found ? { controles: d.cookies.controls, rechazar: d.cookies.hasReject, cubrePct: d.cookies.coversViewportPct } : null,
    cookiesMovilAncho: m.cookies?.found ? m.cookies.width : null,
    movilAnchoLayout: m.scroll ? Math.max(m.scroll.width, m.viewport.vw) : null,
    movilDesbordaPx: m.scroll ? Math.max(m.scroll.width, m.viewport.vw) - 390 : null,
    movilPantallas: m.scroll ? Number((m.scroll.height / m.viewport.vh).toFixed(1)) : null,
    axe: (d.axe || []).reduce((n, v) => n + v.nodes, 0),
    axeReglas: (d.axe || []).map((v) => `${v.id} (${v.nodes})`),
    nombresSospechosos: (d.badNames || []).length,
    ejemplosNombres: (d.badNames || []).slice(0, 5).map((b) => b.name),
    cms: cms(d.hints),
    servidor: d.server?.server || null,
    error: r.error || (d.ok ? null : d.error),
  };
});

await writeFile(join(OUT, "resumen.json"), JSON.stringify(summary, null, 2));

const fecha = rows[0]?.fecha?.slice(0, 10) || "";
const ok = summary.filter((s) => s.ok);
const allOpenSans = new Set(ok.flatMap((s) => s.nombresOpenSans));
const range = (key) => {
  const v = ok.map((s) => s[key]).filter((x) => typeof x === "number");
  const f = (n) => String(n).replace(".", ",");
  return v.length ? `${f(Math.min(...v))}–${f(Math.max(...v))}` : "—";
};

let md = `# Mediciones propias de las portadas\n\n`;
md += `Medido el ${fecha} con \`tools/medicion/medir.mjs\` (Chrome headless, escritorio 1440×900 y móvil 390×844, sin interacción ni scroll, sin aceptar cookies). `;
md += `Webs medidas correctamente: ${ok.length} de ${summary.length}.\n\n`;
md += `## Resumen\n\n`;
md += `- Alto de la franja amarilla en escritorio: ${range("franjaEscritorio")} px (medido en píxeles de la captura; con * cuando un aviso de cookies la tapa y se mide por CSS)\n`;
md += `- Webs sin franja amarilla: ${ok.filter((s) => s.franjaEscritorio == null).map((s) => s.nombre).join(", ") || "ninguna"}\n`;
md += `- Ancho del logo: ${range("logoAncho")} px\n`;
md += `- Nombres distintos de Open Sans en \`@font-face\`, sumando todas las webs: ${allOpenSans.size}\n`;
md += `- Estilos de botón distintos por portada: ${range("estilosBoton")}\n`;
md += `- Tamaños de letra por portada: ${range("tamanosTexto")} · colores de texto: ${range("coloresTexto")}\n`;
md += `- Peso de la portada: ${range("pesoMB")} MB\n`;
md += `- Avisos de cookies sin opción de rechazar en primera capa: ${ok.filter((s) => s.cookies && !s.cookies.rechazar).length} de ${ok.filter((s) => s.cookies).length} detectados\n`;
md += `- Textos distintos en controles de cookies: ${new Set(ok.flatMap((s) => s.cookies?.controles || [])).size}\n`;
md += `- Portadas más anchas que la pantalla del móvil (390 px): ${ok.filter((s) => s.movilDesbordaPx > 0).map((s) => `${s.nombre} (${s.movilAnchoLayout} px)`).join(", ") || "ninguna"}\n`;
md += `- Pantallas de scroll en móvil: ${range("movilPantallas")}\n\n`;

md += `## Por web\n\n`;
md += `| Web | Franja | Logo | Menú (izq–der, filas, actual) | Botones | Tamaños / colores texto | Peso | Cookies: rechazar | Móvil: ancho / pantallas de scroll | axe (nodos) | Nombres accesibles sospechosos | Gestor |\n`;
md += `|---|---|---|---|---|---|---|---|---|---|---|---|\n`;
for (const s of summary) {
  if (!s.ok) {
    md += `| ${s.nombre} | error: ${s.error || s.status} |||||||||||\n`;
    continue;
  }
  const nav = s.menuIzq != null ? `${s.menuIzq}–${s.menuDer}, ${s.menuFilas}, ${s.menuMarcaActual ? "sí" : "no"}` : "—";
  const ck = s.cookies ? (s.cookies.rechazar ? "sí" : "**no**") : "no detectado";
  md += `| [${s.nombre}](${s.url}) | ${s.franjaEscritorio ?? "sin franja"}${s.franjaPorCss ? "*" : ""} | ${s.logoAncho ?? "—"} | ${nav} | ${s.estilosBoton} | ${s.tamanosTexto} / ${s.coloresTexto} | ${String(s.pesoMB).replace(".", ",")} MB | ${ck} | ${s.movilDesbordaPx > 0 ? `**${s.movilAnchoLayout} px**` : "cabe"} / ${String(s.movilPantallas).replace(".", ",")} | ${s.axe} | ${s.nombresSospechosos} | ${s.cms} |\n`;
}

md += `\n## Textos de los controles de cookies\n\n`;
for (const s of ok) if (s.cookies) md += `- **${s.nombre}**: ${s.cookies.controles.map((t) => `«${t}»`).join(", ")}\n`;

md += `\n## Nombres de Open Sans en \`@font-face\`\n\n${[...allOpenSans].sort().map((n) => `\`${n}\``).join(", ")}\n`;

md += `\n## Recurso más pesado por portada\n\n`;
for (const s of ok) if (s.recursoMasPesado) md += `- **${s.nombre}**: ${mb(s.recursoMasPesado.bytes)} MB · \`${decodeURIComponent(s.recursoMasPesado.url.split("/").pop().split("?")[0])}\`\n`;

md += `\n## Nombres accesibles sospechosos (enlaces y botones sin texto visible)\n\n`;
for (const s of ok) if (s.ejemplosNombres.length) md += `- **${s.nombre}**: ${s.ejemplosNombres.map((n) => `«${n}»`).join(", ")}\n`;

md += `\n## Limitaciones\n\n`;
md += `- La franja se detecta por color de fondo amarillo de ancho completo; el menú, por el primer \`<nav>\` con 3 o más enlaces. Revisar a mano las capturas de \`tools/medicion/out/capturas/\`.\n`;
md += `- El peso incluye solo lo que carga sin hacer scroll; con carga diferida puede ser mayor.\n`;
md += `- axe-core detecta solo una parte de los problemas de accesibilidad; no sustituye una revisión manual.\n`;

await writeFile(DOC, md);
console.log(`resumen: ${ok.length}/${summary.length} webs → docs/mediciones.md`);
