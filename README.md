# Compulsa

**Sistema de diseño común para las webs públicas españolas.** Una pieza revisada una vez y válida en todas las ventanillas, como una copia compulsada.

Para que nadie tenga que volver mañana.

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

La página [`ejemplos/index.html`](ejemplos/index.html) muestra el marcado de cada componente.

## Desarrollo

Requiere Node y pnpm. La primera vez, ejecuta `pnpm install`.

```sh
pnpm contraste   # contraste WCAG 2.1 de 22 parejas de tokens; escribe docs/contraste.md
pnpm verificar   # axe WCAG 2.1 A/AA, desbordamiento en móvil, franja y cookies en ejemplos/
pnpm medir       # vuelve a medir las portadas de tools/medicion/ministerios.json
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

Primera versión de los fundamentos. Próximos pasos:

1. Componentes de trámite: campos de formulario, errores, pasos de un proceso, avisos, tablas.
2. Sitio de documentación.
3. Rediseños de ejemplo de webs existentes, con su antes y después.

## Licencia

[MIT](LICENSE). Cualquier organismo, empresa adjudicataria o persona puede copiarlo, adaptarlo y usarlo en su web sin más obligación que conservar el aviso de licencia. Es la misma licencia que GOV.UK Frontend.
