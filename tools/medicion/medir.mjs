// Mide la portada de cada web ministerial en escritorio (1440 px) y móvil (390 px).
// Uso: pnpm medir [id ...] [id=url ...]   (sin ids mide todas las de ministerios.json)
// Salida: tools/medicion/out/<id>.json, capturas y resumen.json

import { chromium } from "playwright";
import { createRequire } from "node:module";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const AXE_PATH = require.resolve("axe-core/axe.min.js");
const OUT = join(here, "out");
const SHOTS = join(OUT, "capturas");

const SITE_TIMEOUT_MS = 90_000;
const GLOBAL_TIMEOUT_MS = 45 * 60_000;

const globalTimer = setTimeout(() => {
  console.error("Tiempo global agotado: cierro el navegador.");
  process.exit(2);
}, GLOBAL_TIMEOUT_MS);

const withTimeout = (promise, ms, label) =>
  Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error(`timeout ${label}`)), ms)),
  ]);

// --- Código que se ejecuta dentro de la página --------------------------------

function inspectPage() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    const s = getComputedStyle(el);
    return s.visibility !== "hidden" && s.display !== "none" && Number(s.opacity) > 0;
  };
  const rgb = (c) => (c.match(/[\d.]+/g) || []).map(Number);
  const isYellow = (c) => {
    const [r, g, b, a = 1] = rgb(c);
    return a > 0.5 && r >= 225 && g >= 170 && b <= 110;
  };
  const all = [...document.querySelectorAll("body *")];

  // Franja amarilla: elementos amarillos de ancho completo cerca de la parte superior.
  const yellow = all.filter((el) => {
    const r = el.getBoundingClientRect();
    return r.top + window.scrollY < 260 && r.height < 400 && r.left > -5 && r.right < vw + 5 && r.width >= vw * 0.9 && isYellow(getComputedStyle(el).backgroundColor) && visible(el);
  });
  let band = null;
  if (yellow.length) {
    const tops = yellow.map((el) => el.getBoundingClientRect().top + window.scrollY);
    const bottoms = yellow.map((el) => el.getBoundingClientRect().bottom + window.scrollY);
    band = { top: Math.round(Math.min(...tops)), height: Math.round(Math.max(...bottoms) - Math.min(...tops)), color: getComputedStyle(yellow[0]).backgroundColor };
  }

  // Logo: imagen o svg más grande dentro de la franja, en la mitad izquierda.
  let logo = null;
  if (band) {
    const imgs = all.filter((el) => (el.tagName === "IMG" || el.tagName === "svg") && visible(el)).map((el) => ({ el, r: el.getBoundingClientRect() }))
      .filter(({ r }) => r.left >= 0 && r.top + window.scrollY >= band.top - 2 && r.bottom + window.scrollY <= band.top + band.height + 2 && r.left < vw / 2);
    imgs.sort((a, b) => b.r.width * b.r.height - a.r.width * a.r.height);
    if (imgs[0]) {
      const { el, r } = imgs[0];
      logo = { width: Math.round(r.width), height: Math.round(r.height), left: Math.round(r.left), src: el.currentSrc || el.getAttribute("src") || "svg", alt: el.getAttribute("alt") };
    }
  }

  // Menú principal: enlaces del primer <nav> que empieza por debajo de 40 px y antes de 400 px.
  let nav = null;
  const navEl = [...document.querySelectorAll("nav, [role=navigation]")].find((n) => {
    const r = n.getBoundingClientRect();
    return visible(n) && r.top + window.scrollY < 400 && n.querySelectorAll("a").length >= 3;
  });
  if (navEl) {
    const links = [...navEl.querySelectorAll("a")].filter(visible).map((a) => a.getBoundingClientRect()).filter((r) => r.top + window.scrollY < 400 && r.left >= 0 && r.right <= vw);
    if (links.length) {
      nav = {
        left: Math.round(Math.min(...links.map((r) => r.left))),
        right: Math.round(Math.max(...links.map((r) => r.right))),
        rows: new Set(links.map((r) => Math.round(r.top))).size,
        current: !!navEl.querySelector("[aria-current], .active, .current, .is-active, .selected"),
      };
    }
  }

  // Tipografía: nombres de @font-face declarados y estilos de texto usados.
  const fontFaces = new Set();
  for (const f of document.fonts) fontFaces.add(f.family.replace(/["']/g, ""));
  for (const sheet of document.styleSheets) {
    let rules;
    try { rules = sheet.cssRules; } catch { continue; }
    for (const rule of rules || []) {
      if (rule.type === CSSRule.FONT_FACE_RULE) fontFaces.add(rule.style.getPropertyValue("font-family").replace(/["']/g, "").trim());
    }
  }
  const sizes = new Set();
  const colors = new Set();
  const families = new Set();
  for (const el of all) {
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1);
    if (!hasText || !visible(el)) continue;
    const s = getComputedStyle(el);
    sizes.add(s.fontSize);
    colors.add(s.color);
    families.add(s.fontFamily.split(",")[0].replace(/["']/g, "").trim());
  }

  // Botones: firmas visuales distintas.
  const btnSel = "button, input[type=submit], input[type=button], [role=button], a[class*=btn i], a[class*=button i], a[class*=boton i]";
  const buttonStyles = new Set();
  for (const el of document.querySelectorAll(btnSel)) {
    if (!visible(el)) continue;
    const s = getComputedStyle(el);
    buttonStyles.add([s.backgroundColor, s.color, s.borderTopWidth, s.borderTopColor, s.borderRadius, s.fontSize, s.fontWeight, s.paddingTop, s.paddingLeft].join("|"));
  }

  // Aviso de cookies.
  const cookieRe = /cookie|consent|gdpr|rgpd|klaro|onetrust|cookiebot|cc[-_]/i;
  const byAttr = all.filter((el) => visible(el) && cookieRe.test(`${el.id} ${typeof el.className === "string" ? el.className : ""}`) && /cookie/i.test(el.innerText || ""));
  const byFixed = all.filter((el) => {
    if (!visible(el)) return false;
    const pos = getComputedStyle(el).position;
    return (pos === "fixed" || pos === "sticky") && /cookie/i.test(el.innerText || "") && el.querySelector("button, a, input");
  });
  const pool = (byAttr.length ? byAttr : byFixed).filter((el) => el.querySelector("button, a, input[type=button], input[type=submit]"));
  pool.sort((a, b) => {
    const ra = a.getBoundingClientRect();
    const rb = b.getBoundingClientRect();
    return rb.width * rb.height - ra.width * ra.height;
  });
  let cookies = { found: false };
  if (pool[0]) {
    const el = pool[0];
    const r = el.getBoundingClientRect();
    const clickSel = "button, a, [role=button], input[type=button], input[type=submit], [onclick], [class*=btn i], [class*=button i], [class*=accept i], [class*=reject i], [class*=rechaz i], [class*=acept i]";
    const clickables = [...el.querySelectorAll("*")].filter((b) => visible(b) && (b.matches(clickSel) || getComputedStyle(b).cursor === "pointer"));
    const leaves = clickables.filter((b) => !clickables.some((c) => c !== b && b.contains(c)));
    const controlsRaw = [...new Set(leaves.map((b) => (b.innerText || b.value || b.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ")).filter((t) => t && t.length < 60))];
    const buttonsRaw = [...el.querySelectorAll("button, [role=button], input[type=button], input[type=submit], a[class*=btn i], a[class*=button i]")].filter(visible)
      .map((b) => (b.innerText || b.value || "").trim().replace(/\s+/g, " ")).filter(Boolean);
    const controls = [...new Set([...controlsRaw, ...buttonsRaw])];
    const buttons = [...el.querySelectorAll("button, [role=button], input[type=button], input[type=submit], a[class*=btn i], a[class*=button i]")].filter(visible)
      .map((b) => (b.innerText || b.value || "").trim().replace(/\s+/g, " ")).filter(Boolean);
    cookies = {
      found: true,
      width: Math.round(r.width),
      height: Math.round(r.height),
      coversViewportPct: Math.round((Math.min(r.width, vw) * Math.min(r.height, vh) * 100) / (vw * vh)),
      buttons,
      controls,
      hasReject: [...controls, ...buttons].some((t) => /rechaz|deneg|reject|no acept/i.test(t)),
      hasAccept: [...controls, ...buttons].some((t) => /acept|accept|de acuerdo|ok\b|vale/i.test(t)),
      text: (el.innerText || "").trim().slice(0, 400),
    };
  }

  // Imágenes y nombres accesibles sospechosos.
  const images = [...document.images].map((img) => ({
    src: img.currentSrc || img.src,
    alt: img.getAttribute("alt"),
    natural: `${img.naturalWidth}x${img.naturalHeight}`,
    rendered: `${Math.round(img.getBoundingClientRect().width)}x${Math.round(img.getBoundingClientRect().height)}`,
  }));
  const suspicious = /\.(jpe?g|png|gif|svg|webp)\b|^(imagen|image|img|icono|icon|banner|foto|picture)[\s_-]*\d*$|_|footer|header|^\d+$/i;
  const badNames = [];
  for (const a of document.querySelectorAll("a, button")) {
    if (!visible(a)) continue;
    const text = (a.innerText || "").trim();
    if (text) continue;
    const img = a.querySelector("img");
    const name = (a.getAttribute("aria-label") || a.getAttribute("title") || (img && img.getAttribute("alt")) || "").trim();
    if (!name || suspicious.test(name)) badNames.push({ name: name || "(sin nombre)", href: a.getAttribute("href"), img: img ? img.currentSrc || img.src : null });
  }

  // Pistas del gestor de contenidos.
  const html = document.documentElement.outerHTML;
  const hints = {
    generator: document.querySelector("meta[name=generator]")?.content || null,
    drupal: /\/sites\/default\/|drupal/i.test(html),
    wordpress: /wp-content|wp-includes/i.test(html),
    sharepoint: /_layouts\/15|sharepoint|_catalogs\/masterpage/i.test(html),
    aem: /\/etc\.clientlibs\/|\/content\/dam\//i.test(html),
    liferay: /liferay|\/o\/[a-z-]+-theme\//i.test(html),
    opencms: /opencms|\/export\/sites\//i.test(html),
  };

  return {
    title: document.title,
    lang: document.documentElement.lang,
    viewport: { vw, vh },
    scroll: { width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight },
    band,
    logo,
    nav,
    fontFaces: [...fontFaces].filter(Boolean).sort(),
    text: { sizes: sizes.size, colors: colors.size, families: [...families] },
    buttonStyles: buttonStyles.size,
    cookies,
    images,
    badNames,
    hints,
  };
}

// --- Franja amarilla medida en píxeles sobre la captura ----------------------
// Cuenta las filas de la parte superior donde más de la mitad de los píxeles son
// amarillos (lo que ve una persona, con independencia del HTML).
async function measureBandPixels(context, page) {
  const height = Math.min(500, await page.evaluate(() => document.documentElement.scrollHeight));
  const width = await page.evaluate(() => window.innerWidth);
  const png = await page.screenshot({ clip: { x: 0, y: 0, width, height } });
  const blank = await context.newPage();
  try {
    return await blank.evaluate(async (b64) => {
      const img = new Image();
      img.src = `data:image/png;base64,${b64}`;
      await img.decode();
      const c = document.createElement("canvas");
      c.width = img.width;
      c.height = img.height;
      const ctx = c.getContext("2d");
      ctx.drawImage(img, 0, 0);
      const { data } = ctx.getImageData(0, 0, c.width, c.height);
      const rows = [];
      for (let y = 0; y < c.height; y++) {
        let yellow = 0;
        for (let x = 0; x < c.width; x += 2) {
          const i = (y * c.width + x) * 4;
          if (data[i] >= 225 && data[i + 1] >= 170 && data[i + 2] <= 110) yellow++;
        }
        rows.push(yellow / (c.width / 2) > 0.5);
      }
      const first = rows.indexOf(true);
      if (first < 0) return null;
      let last = first;
      let gap = 0;
      for (let y = first + 1; y < rows.length; y++) {
        if (rows[y]) { last = y; gap = 0; } else if (++gap > 12) break;
      }
      return { top: first, height: last - first + 1, imageWidth: c.width };
    }, png.toString("base64"));
  } finally {
    await blank.close();
  }
}

// --- Medición por web ------------------------------------------------------

async function measureContext(browser, site, mode) {
  const context = await browser.newContext(
    mode === "desktop"
      ? { viewport: { width: 1440, height: 900 }, locale: "es-ES",
          userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36" }
      : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: "es-ES",
          userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1" },
  );
  const page = await context.newPage();
  const resources = [];
  page.on("requestfinished", async (req) => {
    try {
      const sizes = await req.sizes();
      const res = await req.response();
      resources.push({ url: req.url(), type: req.resourceType(), status: res?.status(), bytes: sizes.responseBodySize + sizes.responseHeadersSize });
    } catch {}
  });
  try {
    const response = await page.goto(site.url, { waitUntil: "load", timeout: 45_000 });
    await page.waitForLoadState("networkidle", { timeout: 10_000 }).catch(() => {});
    await page.waitForTimeout(1500);
    const headers = response ? response.headers() : {};
    const data = await page.evaluate(inspectPage);
    const px = await measureBandPixels(context, page).catch(() => null);
    if (px) {
      // La captura sale a deviceScaleFactor: se pasa a píxeles CSS.
      const ratio = px.imageWidth / data.viewport.vw;
      data.bandPx = { top: Math.round(px.top / ratio), height: Math.round(px.height / ratio) };
    } else {
      data.bandPx = null;
    }
    let axe = null;
    if (mode === "desktop") {
      await page.addScriptTag({ path: AXE_PATH });
      axe = await page.evaluate(async () => {
        const r = await window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] }, resultTypes: ["violations"] });
        return r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length }));
      });
      await page.screenshot({ path: join(SHOTS, `${site.id}-escritorio.jpg`), quality: 70, type: "jpeg" });
      await page.screenshot({ path: join(SHOTS, `${site.id}-cabecera.png`), clip: { x: 0, y: 0, width: 1440, height: Math.max(120, (data.band?.top || 0) + (data.band?.height || 200) + 60) } });
    } else {
      await page.screenshot({ path: join(SHOTS, `${site.id}-movil.jpg`), quality: 70, type: "jpeg" });
    }
    const totalBytes = resources.reduce((n, r) => n + (r.bytes > 0 ? r.bytes : 0), 0);
    const heaviest = [...resources].sort((a, b) => b.bytes - a.bytes).slice(0, 8);
    return {
      ok: true,
      finalUrl: page.url(),
      status: response?.status(),
      server: { server: headers.server || null, poweredBy: headers["x-powered-by"] || null, generator: headers["x-generator"] || null },
      requests: resources.length,
      totalBytes,
      heaviest,
      ...data,
      axe,
    };
  } catch (error) {
    return { ok: false, error: String(error.message || error) };
  } finally {
    await context.close();
  }
}

async function main() {
  await mkdir(SHOTS, { recursive: true });
  const all = JSON.parse(await readFile(join(here, "ministerios.json"), "utf8"));
  const wanted = process.argv.slice(2);
  // "id=url" mide una página que no está en ministerios.json (por ejemplo,
  // un ejemplo de Compulsa) y guarda el resultado en out/extra/.
  const extra = wanted
    .filter((w) => w.includes("="))
    .map((w) => {
      const [id, url] = w.split(/=(.*)/s);
      return { id, nombre: id, url, extra: true };
    });
  const ids = wanted.filter((w) => !w.includes("="));
  const sites = [
    ...(ids.length || !extra.length ? all.filter((s) => !ids.length || ids.includes(s.id)) : []),
    ...extra,
  ];
  await mkdir(join(OUT, "extra"), { recursive: true });
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const fecha = new Date().toISOString();
  try {
    for (const site of sites) {
      const started = Date.now();
      const result = { ...site, fecha };
      try {
        result.escritorio = await withTimeout(measureContext(browser, site, "desktop"), SITE_TIMEOUT_MS, `${site.id} escritorio`);
        result.movil = await withTimeout(measureContext(browser, site, "mobile"), SITE_TIMEOUT_MS, `${site.id} móvil`);
      } catch (error) {
        result.error = String(error.message || error);
      }
      await writeFile(join(OUT, site.extra ? "extra" : "", `${site.id}.json`), JSON.stringify(result, null, 2));
      console.log(`${site.id}: ${result.error || (result.escritorio?.ok ? "ok" : result.escritorio?.error)} (${Math.round((Date.now() - started) / 1000)} s)`);
    }
  } finally {
    await browser.close();
    clearTimeout(globalTimer);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
