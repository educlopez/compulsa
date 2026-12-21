# Inventario de portadas

Qué piezas llevan las portadas de las 24 webs de `tools/medicion/ministerios.json`, medidas el 2026-12-19 con `pnpm inventario` (Chrome sin interfaz, escritorio a 1440 px). Generado por `pnpm inventario:resumen`; no se edita a mano.

La detección es automática: busca textos, roles y clases típicas, así que puede fallar en una web concreta. Sirve para ver qué es común, no para afirmar nada sobre un ministerio en particular sin mirarlo.

| Zona | Pieza | Portadas | Componente de Compulsa |
|---|---|---:|---|
| Cabecera | Buscador en la cabecera | 24 de 24 | Cabecera: botón Buscar que abre el buscador |
| Cabecera | Selector de idioma | 22 de 24 | Cabecera: lista de idiomas |
| Cabecera | Enlace a la sede electrónica | 5 de 24 | Cabecera: enlace Sede electrónica |
| Cabecera | Enlace de accesibilidad | 0 de 24 | Pie: enlaces legales |
| Cabecera | Redes sociales en la cabecera | 0 de 24 | Pie: redes sociales (no en la cabecera) |
| Menú | Menú con desplegables | 18 de 24 | Cabecera: menú con submenús |
| Portada | Noticias | 24 de 24 | Tarjeta |
| Portada | Transparencia | 24 de 24 | Menú y pie |
| Portada | Enlace a la sede electrónica | 23 de 24 | Accesos directos |
| Portada | Carrusel | 21 de 24 | Destacados: todo visible, nada se mueve solo |
| Portada | Plan de Recuperación o fondos europeos | 21 de 24 | Pie: logos de financiación |
| Portada | Contacto | 21 de 24 | Pie: atención a la ciudadanía |
| Portada | Ayudas | 20 de 24 | Accesos directos |
| Portada | Agenda | 19 de 24 | Agenda |
| Portada | Empleo público | 19 de 24 | Lista de enlaces |
| Portada | Trámites | 12 de 24 | Accesos directos |
| Portada | Multimedia | 11 de 24 | Tarjeta |
| Portada | Suscripción | 9 de 24 | Suscripción |
| Pie | Logos en el pie | 21 de 24 | Pie: hueco de logos de financiación |
| Pie | Pie con enlaces | 20 de 24 | Pie |
| Pie | Redes sociales en el pie | 20 de 24 | Pie: redes sociales |

- **Redes sociales enlazadas** (portadas que enlazan cada una): x 23, youtube 23, facebook 22, instagram 22, linkedin 17, tiktok 11, telegram 6, flickr 5, bluesky 5, whatsapp 1.
- **Alto de la portada:** mediana de 4,4 pantallas de escritorio (de 2,3 a 10,4).

## Qué se ha decidido con esto

- La cabecera de Compulsa lleva las piezas que tienen casi todas (buscador, idiomas y menú con desplegables) dentro de la franja. Añade el enlace a la sede electrónica, que casi todas ponen en la portada y solo unas pocas en la cabecera.
- Las redes sociales van solo en el pie, que es donde las ponen la mayoría; ninguna las pone en la cabecera.
- El carrusel se sustituye por destacados fijos: el contenido es el mismo, pero nada se mueve solo y todo se ve a la vez.
- La portada de ejemplo (`ejemplos/portada.html`) incluye cada pieza que aparece en la mitad o más de las portadas.
