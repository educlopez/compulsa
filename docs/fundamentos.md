# Fundamentos

Cada decisión responde a un problema medido en las 24 portadas (`docs/mediciones.md`).

| Problema medido | Decisión en Compulsa | Dónde |
|---|---|---|
| Franja de 95 a 169 px de alto, y cada ministerio con piezas distintas | Una sola anatomía, sacada del inventario de las 24 portadas (`docs/inventario.md`): emblema y nombre, idiomas, sede electrónica, buscador y menú con desplegables dentro de la franja. Mide 104 px con el mismo método de píxeles amarillos; `pnpm verificar` falla si la cabecera pasa de 120 px en escritorio o de 80 px en móvil | `src/componentes/cabecera.css`, `src/cabecera.js` |
| Logo de 147 a 331 px de ancho | Emblema con alto fijo: 48 px en escritorio y 40 px en móvil | `--cp-emblema-alto` |
| 28 nombres distintos para Open Sans | Fuente del sistema: 0 KB descargados y un único nombre | `--cp-fuente` |
| Hasta 16 tamaños de texto en una portada | 6 tamaños; el cuerpo nunca baja de 16 px | `--cp-texto-s` a `--cp-texto-3xl` |
| Hasta 13 colores de texto en una portada | 2 colores de texto, 1 de enlace y 1 de enlace visitado | tokens semánticos |
| Hasta 21 estilos de botón en una portada | 3 variantes y 1 tamaño, con alto mínimo de 44 px | `src/componentes/boton.css` |
| 9 de 21 avisos de cookies sin "Rechazar" | "Aceptar" y "Rechazar" con la misma variante y tamaño, en la primera capa; el aviso no bloquea la página | `src/componentes/cookies.css` |
| Una portada que en móvil se ensancha a 769 px | En móvil la cabecera deja emblema, Buscar y Menú, y el menú se abre en vertical; `pnpm verificar` falla si la página se ensancha | `src/componentes/cabecera.css` |
| Menús que no marcan la página actual | `aria-current="page"` con subrayado de 4 px y color de acción | `.cp-navegacion__enlace` |
| Carrusel que pasa solo en 21 de 24 portadas | Destacados fijos: uno principal y hasta tres secundarios, todos visibles | `src/componentes/destacados.css` |
| Errores de formulario sin texto ni enlace al campo (WCAG 3.3.1 y 1.3.1; aún no medido en las portadas) | Etiqueta visible en cada campo; errores enlazados al campo con `aria-describedby` y resumen con enlaces | `src/componentes/campo.css`, `src/formulario.js` |

## Reglas

- Los componentes solo usan tokens semánticos (`--cp-texto`, `--cp-accion`…), nunca primitivos.
- Todo color está en OKLCH y dentro de sRGB. `pnpm contraste` comprueba 33 parejas y escribe `docs/contraste.md`.
- Un único estilo de foco en todo el sistema: amarillo con borde oscuro.
- Los enlaces siempre van subrayados.
- Toda página de ejemplo empieza con el aviso "Concepto no oficial" y usa el emblema inventado de Compulsa, nunca el escudo ni la marca de un organismo real.

## Emblema

Decidido el 2026-12-21 a partir de un prototipo con cuatro variantes en la cabecera real, a 120, 32 y 16 px.

- **Elegido: Rosa.** Dos cuadrados rojos girados 45 grados forman una estrella de ocho puntas, con un disco blanco y un punto rojo en el centro. Tiene aire de emblema institucional sin copiar ningún símbolo real (ni corona, ni columnas, ni cuarteles) y se sigue leyendo a 16 px. Está en las cabeceras, en el pie y en `favicon.svg`.
- **Descartado: Sello.** Anillo con un edificio público. Las columnas recordaban a las del escudo y a 16 px se veía recargado.
- **Descartado: Franjas.** Dos barras y un punto en un marco. Se leía bien pequeño, pero parecía el icono de una aplicación, no de un organismo.
- **Descartado: Ventanilla.** El arco de una ventanilla con su mostrador. Contaba bien la idea, pero a 16 px se confundía con una letra A.

## Comprobaciones

```sh
pnpm contraste   # contraste WCAG de los tokens
pnpm verificar   # axe WCAG 2.1 A/AA, desbordamiento móvil, franja, cookies y errores de formulario en todas las páginas
```
