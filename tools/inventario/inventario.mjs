// Inventario de piezas de las portadas reales: qué lleva la cabecera, el
// menú, la portada y el pie de cada web de tools/medicion/ministerios.json.
// Escribe tools/inventario/out/<id>.json; pnpm inventario:resumen genera docs/inventario.md.
// Uso: pnpm inventario [id ...]
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const aqui = dirname(fileURLToPath(import.meta.url));
const OUT = join(aqui, "out");
const DOC = join(aqui, "..", "..", "docs", "inventario.md");
const LIMITE_WEB = 90_000;
const LIMITE_TOTAL = 40 * 60_000;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36";

const temporizador = setTimeout(() => {
  console.error("Tiempo total agotado");
  process.exit(2);
}, LIMITE_TOTAL);

const conLimite = (promesa, ms, etiqueta) =>
  Promise.race([promesa, new Promise((_, no) => setTimeout(() => no(new Error(`tiempo agotado ${etiqueta}`)), ms))]);

// Se ejecuta dentro de la página
function inspeccionar() {
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none";
  };
  const texto = (el) => (el.innerText || el.getAttribute("aria-label") || el.title || el.querySelector("img")?.alt || "").replace(/\s+/g, " ").trim();
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const alto = document.documentElement.scrollHeight;

  // Zonas
  const cabecera =
    document.querySelector("header, [role=banner], #header, .header, #cabecera, .cabecera") || null;
  const pie =
    [...document.querySelectorAll("footer, [role=contentinfo], #footer, .footer, #pie, .pie")].filter(visible).pop() || null;
  const enlacesDe = (zona) =>
    zona ? [...zona.querySelectorAll("a, button")].filter(visible).map(texto).filter(Boolean) : [];

  const enlacesCabecera = enlacesDe(cabecera);
  const todos = [...document.querySelectorAll("a")];
  const hrefs = todos.map((a) => a.href);

  const redes = {};
  for (const [red, re] of Object.entries({
    x: /(twitter|x)\.com\//i, facebook: /facebook\.com/i, instagram: /instagram\.com/i,
    youtube: /youtube\.com|youtu\.be/i, linkedin: /linkedin\.com/i, flickr: /flickr\.com/i,
    tiktok: /tiktok\.com/i, telegram: /t\.me\//i, whatsapp: /whatsapp/i, bluesky: /bsky\.app/i,
    spotify: /spotify\.com/i, ivoox: /ivoox\.com/i,
  })) {
    const enlaces = todos.filter((a) => re.test(a.href));
    if (enlaces.length) {
      redes[red] = {
        cabecera: enlaces.some((a) => cabecera?.contains(a)),
        pie: enlaces.some((a) => pie?.contains(a)),
      };
    }
  }

  const idiomas = ["English", "Català", "Catalá", "Euskara", "Galego", "Valencià", "Français"];
  const textoCabecera = cabecera ? cabecera.innerText : "";
  const selectorIdioma =
    idiomas.filter((i) => textoCabecera.includes(i) || todos.some((a) => texto(a) === i)).length >= 2 ||
    !!document.querySelector('select[name*=lang i], [class*=idioma i], [class*=language i], [id*=idioma i], [class*=lang-] , [hreflang]');

  const busca = (re) => todos.some((a) => re.test(texto(a)) || re.test(a.href));

  // Navegación principal: la nav con más enlaces de primer nivel dentro de la cabecera, o la primera nav
  const navs = [...document.querySelectorAll("nav, [role=navigation]")].filter(visible);
  const navPrincipal =
    navs.filter((n) => !cabecera || cabecera.contains(n) || docTop(n) < 400)
      .sort((a, b) => b.querySelectorAll(":scope > ul > li, ul:first-of-type > li").length - a.querySelectorAll(":scope > ul > li, ul:first-of-type > li").length)[0] || null;
  let menu = [];
  if (navPrincipal) {
    const lista = navPrincipal.querySelector("ul");
    menu = lista ? [...lista.children].filter(visible).map((li) => texto(li.querySelector("a, button, span") || li)).filter(Boolean) : [];
  }
  const desplegable = !!navPrincipal && (
    navPrincipal.querySelectorAll("ul ul").length > 0 ||
    !!navPrincipal.querySelector("[aria-expanded], [aria-haspopup]")
  );

  // Secciones de la portada: títulos h2/h3 entre la cabecera y el pie
  const inicio = cabecera ? cabecera.getBoundingClientRect().bottom + window.scrollY : 0;
  const fin = pie ? docTop(pie) : alto;
  const titulos = [...document.querySelectorAll("h1, h2, h3")]
    .filter(visible)
    .filter((h) => { const t = docTop(h); return t >= inicio - 5 && t < fin; })
    .map((h) => ({ nivel: h.tagName, texto: texto(h).slice(0, 80) }))
    .filter((h) => h.texto);

  const carrusel = !!document.querySelector('[class*=swiper i], [class*=slick i], [class*=carousel i], [class*=owl-] , [class*=slider i], [class*=carrusel i], [aria-roledescription=carousel]');

  const pieTitulos = pie ? [...pie.querySelectorAll("h2, h3, h4, h5, strong, .title, [class*=titulo i]")].filter(visible).map(texto).filter((t) => t && t.length < 60) : [];
  const pieLogos = pie ? [...pie.querySelectorAll("img, svg")].filter(visible).filter((i) => i.getBoundingClientRect().width > 40).map((i) => (i.alt || i.getAttribute("aria-label") || i.src?.split("/").pop() || "svg").slice(0, 60)) : [];
  const pieEnlaces = enlacesDe(pie);

  return {
    url: location.href,
    titulo: document.title,
    cabecera: {
      encontrada: !!cabecera,
      alto: cabecera ? Math.round(cabecera.getBoundingClientRect().height) : null,
      enlaces: enlacesCabecera.slice(0, 60),
      buscador: !!(cabecera || document).querySelector('input[type=search], input[name*=search i], input[name*=buscar i], input[name=q], [role=search], [class*=search i], [class*=buscador i]'),
      selectorIdioma,
      sede: /sede/i.test(enlacesCabecera.join(" ")),
      accesibilidad: /accesib|contraste|tamaño|A\+/i.test(enlacesCabecera.join(" ")),
      redes: Object.entries(redes).filter(([, v]) => v.cabecera).map(([k]) => k),
      logos: cabecera ? [...cabecera.querySelectorAll("img, svg")].filter(visible).filter((i) => i.getBoundingClientRect().width > 40).map((i) => (i.alt || i.getAttribute("aria-label") || "").slice(0, 80)) : [],
    },
    menu: { elementos: menu.slice(0, 20), cantidad: menu.length, desplegable },
    portada: {
      titulos: titulos.slice(0, 60),
      carrusel,
      agenda: busca(/agenda/i),
      noticias: busca(/noticia|actualidad|prensa|comunicación/i),
      multimedia: busca(/multimedia|vídeo|video|galer[ií]a|fotograf/i),
      transparencia: busca(/transparencia/i),
      sede: busca(/sede electr/i),
      suscripcion: busca(/suscri|bolet[ií]n|newsletter|alertas/i),
      tramites: busca(/tr[aá]mite|servicios? (a la )?ciudadan/i),
      ayudas: busca(/ayuda|subvenci|convocatoria/i),
      empleoPublico: busca(/empleo p[uú]blico|oposicion/i),
      contacto: busca(/contact|atenci[oó]n (a la )?ciudadan|buz[oó]n/i),
      planRecuperacion: busca(/recuperaci[oó]n|next ?generation|prtr/i) || !!document.querySelector('img[alt*=Recuperaci i], img[src*=prtr i], img[alt*=NextGeneration i]'),
      pantallas: +(alto / innerHeight).toFixed(1),
    },
    pie: {
      encontrado: !!pie,
      titulos: [...new Set(pieTitulos)].slice(0, 30),
      enlaces: [...new Set(pieEnlaces)].slice(0, 80),
      logos: pieLogos.slice(0, 20),
      redes: Object.entries(redes).filter(([, v]) => v.pie).map(([k]) => k),
    },
    redes: Object.keys(redes),
  };
}

async function inventariar(navegador, web) {
  const contexto = await navegador.newContext({ viewport: { width: 1440, height: 900 }, userAgent: UA, locale: "es-ES" });
  const pagina = await contexto.newPage();
  try {
    await pagina.goto(web.url, { waitUntil: "domcontentloaded", timeout: 60_000 });
    await pagina.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => {});
    return { ok: true, ...(await pagina.evaluate(inspeccionar)) };
  } catch (error) {
    return { ok: false, error: String(error.message || error) };
  } finally {
    await contexto.close();
  }
}

const webs = JSON.parse(await readFile(join(aqui, "..", "medicion", "ministerios.json"), "utf8"));
const pedidas = process.argv.slice(2);
const lista = pedidas.length ? webs.filter((w) => pedidas.includes(w.id)) : webs;
await mkdir(OUT, { recursive: true });

const navegador = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const web of lista) {
    const inicio = Date.now();
    const r = await conLimite(inventariar(navegador, web), LIMITE_WEB, web.id).catch((e) => ({ ok: false, error: e.message }));
    await writeFile(join(OUT, `${web.id}.json`), JSON.stringify({ id: web.id, nombre: web.nombre, fecha: new Date().toISOString(), ...r }, null, 2));
    console.log(`${web.id}: ${r.ok ? "ok" : r.error} (${Math.round((Date.now() - inicio) / 1000)} s)`);
  }
} finally {
  await navegador.close();
  clearTimeout(temporizador);
}
