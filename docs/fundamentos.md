# Fundamentos

Cada decisión responde a un problema medido en las 24 portadas (`docs/mediciones.md`).

| Problema medido | Decisión en Compulsa | Dónde |
|---|---|---|
| Franja de 95 a 169 px de alto | Franja de 64 px como máximo en escritorio, comprobada por `pnpm verificar` | `src/componentes/cabecera.css` |
| Logo de 147 a 331 px de ancho | Hueco de logo con alto fijo de 40 px; el ancho sale de la proporción | `--cp-logo-alto` |
| 28 nombres distintos para Open Sans | Fuente del sistema: 0 KB descargados y un único nombre | `--cp-fuente` |
| Hasta 16 tamaños de texto en una portada | 6 tamaños; el cuerpo nunca baja de 16 px | `--cp-texto-s` a `--cp-texto-3xl` |
| Hasta 13 colores de texto en una portada | 2 colores de texto, 1 de enlace y 1 de enlace visitado | tokens semánticos |
| Hasta 21 estilos de botón en una portada | 3 variantes y 1 tamaño, con alto mínimo de 44 px | `src/componentes/boton.css` |
| 9 de 21 avisos de cookies sin "Rechazar" | "Aceptar" y "Rechazar" con la misma variante y tamaño, en la primera capa; el aviso no bloquea la página | `src/componentes/cookies.css` |
| Una portada que en móvil se ensancha a 769 px | La navegación se desplaza dentro de su fila; `pnpm verificar` falla si la página se ensancha | `src/componentes/cabecera.css` |
| Menús que no marcan la página actual | `aria-current="page"` con subrayado de 4 px y color de acción | `.cp-navegacion__enlace` |
| Errores de formulario sin texto ni enlace al campo (WCAG 3.3.1 y 1.3.1; aún no medido en las portadas) | Etiqueta visible en cada campo; errores enlazados al campo con `aria-describedby` y resumen con enlaces | `src/componentes/campo.css`, `src/formulario.js` |

## Reglas

- Los componentes solo usan tokens semánticos (`--cp-texto`, `--cp-accion`…), nunca primitivos.
- Todo color está en OKLCH y dentro de sRGB. `pnpm contraste` comprueba 33 parejas y escribe `docs/contraste.md`.
- Un único estilo de foco en todo el sistema: amarillo con borde oscuro.
- Los enlaces siempre van subrayados.
- Toda página de ejemplo empieza con el aviso "Concepto no oficial" y usa un hueco de logo, nunca un escudo ni la marca de un organismo real.

## Comprobaciones

```sh
pnpm contraste   # contraste WCAG de los tokens
pnpm verificar   # axe WCAG 2.1 A/AA, desbordamiento móvil, franja, cookies y errores de formulario en todas las páginas
```
