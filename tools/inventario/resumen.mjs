// Resume tools/inventario/out/*.json en docs/inventario.md: cuántas portadas
// llevan cada pieza y con qué componente de Compulsa se cubre.
// Uso: pnpm inventario:resumen
import { readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const aqui = dirname(fileURLToPath(import.meta.url));
const OUT = join(aqui, "out");
const DOC = join(aqui, "..", "..", "docs", "inventario.md");

const archivos = (await readdir(OUT)).filter((f) => f.endsWith(".json")).sort();
const webs = [];
for (const f of archivos) webs.push(JSON.parse(await readFile(join(OUT, f), "utf8")));
const validas = webs.filter((w) => w.ok);
const n = validas.length;
const fecha = validas.map((w) => w.fecha.slice(0, 10)).sort().at(-1);

const piezas = [
  ["Cabecera", "Buscador en la cabecera", (w) => w.cabecera?.buscador, "Cabecera: botón Buscar que abre el buscador"],
  ["Cabecera", "Selector de idioma", (w) => w.cabecera?.selectorIdioma, "Cabecera: lista de idiomas"],
  ["Cabecera", "Enlace a la sede electrónica", (w) => w.cabecera?.sede, "Cabecera: enlace Sede electrónica"],
  ["Cabecera", "Enlace de accesibilidad", (w) => w.cabecera?.accesibilidad, "Pie: enlaces legales"],
  ["Cabecera", "Redes sociales en la cabecera", (w) => w.cabecera?.redes?.length > 0, "Pie: redes sociales (no en la cabecera)"],
  ["Menú", "Menú con desplegables", (w) => w.menu?.desplegable, "Cabecera: menú con submenús"],
  ["Portada", "Carrusel", (w) => w.portada?.carrusel, "Destacados: todo visible, nada se mueve solo"],
  ["Portada", "Noticias", (w) => w.portada?.noticias, "Tarjeta"],
  ["Portada", "Agenda", (w) => w.portada?.agenda, "Agenda"],
  ["Portada", "Enlace a la sede electrónica", (w) => w.portada?.sede, "Accesos directos"],
  ["Portada", "Transparencia", (w) => w.portada?.transparencia, "Menú y pie"],
  ["Portada", "Plan de Recuperación o fondos europeos", (w) => w.portada?.planRecuperacion, "Pie: logos de financiación"],
  ["Portada", "Multimedia", (w) => w.portada?.multimedia, "Tarjeta"],
  ["Portada", "Trámites", (w) => w.portada?.tramites, "Accesos directos"],
  ["Portada", "Ayudas", (w) => w.portada?.ayudas, "Accesos directos"],
  ["Portada", "Suscripción", (w) => w.portada?.suscripcion, "Suscripción"],
  ["Portada", "Contacto", (w) => w.portada?.contacto, "Pie: atención a la ciudadanía"],
  ["Portada", "Empleo público", (w) => w.portada?.empleoPublico, "Lista de enlaces"],
  ["Pie", "Pie con enlaces", (w) => w.pie?.enlaces?.length > 0, "Pie"],
  ["Pie", "Logos en el pie", (w) => w.pie?.logos?.length > 0, "Pie: hueco de logos de financiación"],
  ["Pie", "Redes sociales en el pie", (w) => w.pie?.redes?.length > 0, "Pie: redes sociales"],
];

const filas = piezas
  .map(([zona, pieza, tiene, componente]) => ({ zona, pieza, cuantas: validas.filter(tiene).length, componente }))
  .sort((a, b) => (a.zona === b.zona ? b.cuantas - a.cuantas : 0));

const redes = {};
for (const w of validas) for (const r of new Set(w.redes || [])) redes[r] = (redes[r] || 0) + 1;
const redesTexto = Object.entries(redes).sort((a, b) => b[1] - a[1]).map(([r, c]) => `${r} ${c}`).join(", ");
const pantallas = validas.map((w) => w.portada?.pantallas).filter(Number.isFinite).sort((a, b) => a - b);
const mediana = pantallas[Math.floor(pantallas.length / 2)];
const fallidas = webs.filter((w) => !w.ok).map((w) => `${w.nombre} (${w.error})`);

const md = `# Inventario de portadas

Qué piezas llevan las portadas de las ${n} webs de \`tools/medicion/ministerios.json\`, medidas el ${fecha} con \`pnpm inventario\` (Chrome sin interfaz, escritorio a 1440 px). Generado por \`pnpm inventario:resumen\`; no se edita a mano.

La detección es automática: busca textos, roles y clases típicas, así que puede fallar en una web concreta. Sirve para ver qué es común, no para afirmar nada sobre un ministerio en particular sin mirarlo.

| Zona | Pieza | Portadas | Componente de Compulsa |
|---|---|---:|---|
${filas.map((f) => `| ${f.zona} | ${f.pieza} | ${f.cuantas} de ${n} | ${f.componente} |`).join("\n")}

- **Redes sociales enlazadas** (portadas que enlazan cada una): ${redesTexto}.
- **Alto de la portada:** mediana de ${String(mediana).replace(".", ",")} pantallas de escritorio (de ${String(pantallas[0]).replace(".", ",")} a ${String(pantallas.at(-1)).replace(".", ",")}).
${fallidas.length ? `- **Sin datos:** ${fallidas.join("; ")}.\n` : ""}
## Qué se ha decidido con esto

- La cabecera de Compulsa lleva las piezas que tienen casi todas (buscador, idiomas y menú con desplegables) dentro de la franja. Añade el enlace a la sede electrónica, que casi todas ponen en la portada y solo unas pocas en la cabecera.
- Las redes sociales van solo en el pie, que es donde las ponen la mayoría; ninguna las pone en la cabecera.
- El carrusel se sustituye por destacados fijos: el contenido es el mismo, pero nada se mueve solo y todo se ve a la vez.
- La portada de ejemplo (\`ejemplos/portada.html\`) incluye cada pieza que aparece en la mitad o más de las portadas.
`;

await writeFile(DOC, md);
console.log(`docs/inventario.md: ${n} webs, ${filas.length} piezas`);
