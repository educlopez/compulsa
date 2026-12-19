// Comprueba el contraste WCAG 2.1 de las parejas de tokens de Compulsa.
// Lee src/tokens.css, resuelve var(), convierte OKLCH a sRGB y escribe
// docs/contraste.md. Sale con código 1 si alguna pareja no cumple.
import { readFileSync, writeFileSync } from "node:fs";

const css = readFileSync(new URL("../../src/tokens.css", import.meta.url), "utf8");
const raiz = css.slice(css.indexOf(":root"), css.indexOf("@media"));
const tokens = Object.fromEntries(
  [...raiz.matchAll(/(--cp-[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]),
);

function resolver(nombre, visto = new Set()) {
  if (visto.has(nombre)) throw new Error(`Ciclo en ${nombre}`);
  visto.add(nombre);
  const valor = tokens[nombre];
  if (!valor) throw new Error(`Token desconocido: ${nombre}`);
  const ref = valor.match(/^var\((--cp-[\w-]+)\)$/);
  return ref ? resolver(ref[1], visto) : valor;
}

function oklchASrgb(valor) {
  const m = valor.match(/oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)/);
  if (!m) throw new Error(`No es oklch: ${valor}`);
  const [L, C, H] = m.slice(1).map(Number);
  const h = (H * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const [l, mm, s] = [l_ ** 3, m_ ** 3, s_ ** 3];
  const lineal = [
    4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * mm + 1.707614701 * s,
  ];
  const fuera = lineal.some((c) => c < -0.001 || c > 1.001);
  return { lineal: lineal.map((c) => Math.min(1, Math.max(0, c))), fuera };
}

const luminancia = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
function hex(lineal) {
  return "#" + lineal
    .map((c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055))
    .map((c) => Math.round(c * 255).toString(16).padStart(2, "0"))
    .join("");
}

// [primer plano, fondo, mínimo, uso]
const PAREJAS = [
  ["--cp-texto", "--cp-fondo", 4.5, "Texto principal"],
  ["--cp-texto", "--cp-fondo-suave", 4.5, "Texto en el pie"],
  ["--cp-texto-suave", "--cp-fondo", 4.5, "Texto secundario"],
  ["--cp-texto-suave", "--cp-fondo-suave", 4.5, "Texto secundario en el pie"],
  ["--cp-enlace", "--cp-fondo", 4.5, "Enlace"],
  ["--cp-enlace", "--cp-fondo-suave", 4.5, "Enlace en el pie"],
  ["--cp-enlace-visitado", "--cp-fondo", 4.5, "Enlace visitado"],
  ["--cp-texto-invertido", "--cp-accion", 4.5, "Botón primario"],
  ["--cp-texto-invertido", "--cp-accion-hover", 4.5, "Botón primario, hover"],
  ["--cp-accion", "--cp-fondo", 4.5, "Botón secundario"],
  ["--cp-accion-hover", "--cp-accion-fondo", 4.5, "Botón secundario, hover"],
  ["--cp-franja-texto", "--cp-franja", 4.5, "Nombre del organismo en la franja"],
  ["--cp-foco-borde", "--cp-foco", 4.5, "Enlace con foco"],
  ["--cp-texto-invertido", "--cp-gris-900", 4.5, "Aviso de concepto"],
  ["--cp-foco", "--cp-gris-900", 4.5, "Aviso de concepto, resaltado"],
  ["--cp-exito", "--cp-exito-fondo", 4.5, "Mensaje de éxito"],
  ["--cp-aviso", "--cp-aviso-fondo", 4.5, "Mensaje de aviso"],
  ["--cp-error", "--cp-error-fondo", 4.5, "Mensaje de error"],
  ["--cp-error", "--cp-fondo", 4.5, "Texto de error"],
  ["--cp-accion", "--cp-accion-fondo", 4.5, "Aviso informativo, tipo"],
  ["--cp-texto", "--cp-accion-fondo", 4.5, "Aviso informativo, texto"],
  ["--cp-texto", "--cp-aviso-fondo", 4.5, "Aviso de atención, texto"],
  ["--cp-texto", "--cp-error-fondo", 4.5, "Aviso de error, texto"],
  ["--cp-texto", "--cp-exito-fondo", 4.5, "Aviso de éxito, texto"],
  ["--cp-error", "--cp-fondo", 3, "Borde de campo con error (no texto)"],
  ["--cp-texto-invertido", "--cp-exito", 4.5, "Panel de confirmación"],
  ["--cp-texto", "--cp-fondo-realce", 4.5, "Etiqueta de estado neutra"],
  ["--cp-enlace", "--cp-accion-fondo", 4.5, "Acceso directo, hover"],
  ["--cp-texto-suave", "--cp-accion-fondo", 4.5, "Acceso directo, detalle en hover"],
  ["--cp-texto-suave", "--cp-error-fondo", 4.5, "Acceso urgente, detalle"],
  ["--cp-borde-control", "--cp-fondo", 3, "Borde de campo (no texto)"],
  ["--cp-foco-borde", "--cp-fondo", 3, "Contorno de foco (no texto)"],
  ["--cp-institucional", "--cp-fondo-suave", 3, "Línea del pie (no texto)"],
];

const filas = [];
let fallos = 0;
for (const [fg, bg, minimo, uso] of PAREJAS) {
  const a = oklchASrgb(resolver(fg));
  const b = oklchASrgb(resolver(bg));
  const [l1, l2] = [luminancia(a.lineal), luminancia(b.lineal)].sort((x, y) => y - x);
  const ratio = (l1 + 0.05) / (l2 + 0.05);
  const ok = ratio >= minimo;
  const aaa = minimo === 4.5 && ratio >= 7;
  if (!ok) fallos++;
  const gama = a.fuera || b.fuera ? " (fuera de sRGB, recortado)" : "";
  filas.push(
    `| ${uso} | \`${fg}\` ${hex(a.lineal)} | \`${bg}\` ${hex(b.lineal)} | ${ratio.toFixed(2).replace(".", ",")}:1 | ${minimo.toString().replace(".", ",")}:1 | ${ok ? (aaa ? "AAA" : "AA") : "NO CUMPLE"}${gama} |`,
  );
}

const md = `# Contraste de los tokens

Generado por \`pnpm contraste\` a partir de \`src/tokens.css\`. No editar a mano.

Mínimos WCAG 2.1: 4,5:1 para texto (1.4.3) y 3:1 para bordes de controles y foco (1.4.11). "AAA" indica texto que además llega a 7:1 (1.4.6).

| Uso | Primer plano | Fondo | Contraste | Mínimo | Resultado |
|---|---|---|---|---|---|
${filas.join("\n")}

${fallos ? `**${fallos} pareja(s) no cumplen.**` : `Las ${PAREJAS.length} parejas cumplen.`}
`;

writeFileSync(new URL("../../docs/contraste.md", import.meta.url), md);
console.log(filas.join("\n"));
console.log(fallos ? `\n${fallos} fallo(s)` : `\n${PAREJAS.length}/${PAREJAS.length} OK`);
process.exit(fallos ? 1 : 0);
