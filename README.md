# Compulsa

**Sistema de diseño común para las webs públicas españolas.** Una pieza revisada una vez y válida en todas las ventanillas, como una copia compulsada.

Para que nadie tenga que volver mañana.

**[Ver el sitio](https://educlopez.github.io/compulsa/)** · [Componentes](https://educlopez.github.io/compulsa/componentes.html) · [Antes y después](https://educlopez.github.io/compulsa/ejemplos/antes-despues.html)

> [!IMPORTANT]
> **Concepto abierto, no oficial.** Compulsa no pertenece a ningún organismo público ni habla en su nombre. Los ejemplos usan un hueco de logo y nombres inventados, nunca el escudo ni la marca de un organismo real.

## Por qué

Medimos las portadas de 22 webs ministeriales, el portal de Justicia y La Moncloa el 18-12-2026 ([mediciones](docs/mediciones.md)):

- La franja amarilla común mide entre 95 y 169 px de alto según el ministerio.
- Las hojas de estilo declaran la misma Open Sans con 28 nombres distintos.
- Una sola portada llega a tener 21 estilos de botón.
- 9 de los 21 avisos de cookies detectados no ofrecen "Rechazar" en la primera capa.
- Una portada se ensancha a 769 px en un móvil de 390 px.
- La portada más pesada descarga 15,3 MB.

Según el Observatorio de Accesibilidad Web, en junio de 2025 solo 4 de 398 webs de la Administración General del Estado (1,01 %) eran plenamente conformes ([fuentes](docs/fuentes.md)).

Cada organismo resuelve por separado los mismos problemas. Compulsa propone resolverlos una vez.

## Qué incluye

| Pieza | Archivo | Problema que resuelve |
|---|---|---|
| Tokens | `src/tokens.css` | Color en OKLCH con contraste comprobado, 6 tamaños de texto, espaciado, foco único |
| Base | `src/base.css` | Tipografía, enlaces subrayados, "Saltar al contenido" |
| Botón | `src/componentes/boton.css` | 3 variantes y 1 tamaño, de 44 px de alto como mínimo |
| Cabecera | `src/componentes/cabecera.css` | Franja de 64 px, hueco de logo, buscador, página actual marcada |
| Aviso de cookies | `src/componentes/cookies.css`, `src/cookies.js` | "Aceptar" y "Rechazar" con el mismo peso; no bloquea la página |
| Pie | `src/componentes/pie.css` | Atención a la ciudadanía primero, enlaces legales después |
| Campos de formulario | `src/componentes/campo.css` | Etiqueta siempre visible, ayuda, error enlazado al campo, ancho según el dato |
| Resumen de errores | `src/componentes/resumen-errores.css`, `src/formulario.js` | Lista de errores con enlace a cada campo; recibe el foco y el título de la página empieza por "Error:" |
| Aviso | `src/componentes/aviso.css` | Información, éxito, atención y error, con el tipo dicho en texto y no solo con color |
| Pasos | `src/componentes/pasos.css` | "Paso 2 de 4" siempre visible y paso actual marcado |
| Tabla | `src/componentes/tabla.css` | Cifras alineadas; en móvil se desplaza dentro de su caja sin ensanchar la página |
| Fecha | `src/componentes/fecha.css` | Día, mes y año en tres campos numéricos, con un solo error para los tres |
| Subida de documentos | `src/componentes/subida.css` | Control nativo con formato y tamaño máximo a la vista |
| Resumen de respuestas | `src/componentes/resumen-respuestas.css` | Revisar antes de enviar, con "Cambiar" en cada respuesta |
| Confirmación | `src/componentes/confirmacion.css` | Fin del trámite con número de referencia |
| Estado | `src/componentes/etiqueta.css` | Estado de un expediente dicho en texto, no solo con color |
| Tarjeta | `src/componentes/tarjeta.css` | Noticias en dos tamaños, con toda la tarjeta clicable |
| Accesos directos | `src/componentes/accesos.css` | Las tareas más buscadas, con verbo |
| Migas de pan | `src/componentes/migas.css` | Dónde estás, con la página actual sin enlace |

La relación completa entre cada problema medido y cada decisión está en [docs/fundamentos.md](docs/fundamentos.md).

Todo es HTML y CSS. No hace falta framework, compilación ni descargar fuentes.

## Uso

Copia `src/` en tu proyecto y enlaza la hoja única:

```html
<link rel="stylesheet" href="src/compulsa.css">
```

Para el aviso de cookies:

```html
<script type="module">
  import { iniciarAvisoCookies } from "./src/cookies.js";
  iniciarAvisoCookies();
</script>
```

Para validar formularios con los componentes de Compulsa:

```html
<script type="module">
  import { iniciarFormulario } from "./src/formulario.js";
  document.querySelectorAll("[data-cp-formulario]").forEach(iniciarFormulario);
</script>
```

El catálogo [`componentes.html`](componentes.html) muestra cada componente con su código y sus reglas de uso. Ejemplos de páginas completas:

- [`ejemplos/portada.html`](ejemplos/portada.html): portada de un ministerio, con la búsqueda y los trámites primero
- [`ejemplos/pedir-cita.html`](ejemplos/pedir-cita.html): trámite de cuatro pasos, hasta la confirmación
- [`ejemplos/antes-despues.html`](ejemplos/antes-despues.html): cuatro portadas reales frente a la de Compulsa, con la misma medición
- [`ejemplos/index.html`](ejemplos/index.html): fundamentos de color, tipografía y botón

Para verlos en local, sirve la carpeta del repo, por ejemplo con `python3 -m http.server 4321`, y abre `http://127.0.0.1:4321/`. Los scripts son módulos y no funcionan abriendo el archivo directamente.

## Desarrollo

Requiere Node y pnpm. La primera vez, ejecuta `pnpm install`.

```sh
pnpm contraste   # contraste WCAG 2.1 de 33 parejas de tokens; escribe docs/contraste.md
pnpm verificar   # axe WCAG 2.1 A/AA, desbordamiento en móvil, franja, cookies y errores de formulario en todas las páginas
pnpm medir       # vuelve a medir las portadas de tools/medicion/ministerios.json
pnpm medir id=url   # mide cualquier otra página con los mismos criterios
pnpm resumen     # regenera docs/mediciones.md a partir de la medición
```

`pnpm verificar` y `pnpm medir` usan el Chrome instalado en el sistema.

## Documentación

- [Análisis de partida](docs/analisis.md): problemas detectados y su comprobación
- [Fuentes](docs/fuentes.md): cada dato contrastado con su fuente primaria
- [Mediciones](docs/mediciones.md): datos propios de las 24 portadas
- [Fundamentos](docs/fundamentos.md): de cada problema a cada decisión
- [Contraste](docs/contraste.md): contraste de los tokens, generado

## Estado

Primera versión completa: tokens, 18 componentes, un trámite de principio a fin, una portada, el catálogo y el antes y después. Lo siguiente:

1. Probar los componentes con lectores de pantalla (VoiceOver, NVDA) y con personas usuarias; axe solo detecta una parte de los problemas.
2. Publicar el paquete en npm.
3. Más patrones: identificación con Cl@ve, pago de tasas y consulta de expedientes.

## Licencia

[MIT](LICENSE). Cualquier organismo, empresa adjudicataria o persona puede copiarlo, adaptarlo y usarlo en su web sin más obligación que conservar el aviso de licencia. Es la misma licencia que GOV.UK Frontend.
