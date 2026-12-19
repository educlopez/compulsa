# Análisis de partida: las webs de los 22 ministerios

> Documento de trabajo. Cada cifra de este documento es una hipótesis
> **pendiente de medir o verificar por nosotros** en su fuente primaria
> (la web en vivo, el BOE, el informe del OAW, etc.). Ninguna se publica
> en el README, la web o redes hasta tener la columna «Verificado» rellena
> con fuente y fecha.

Fecha de partida: 2026-12-18.

Estado de la verificación: fuentes primarias en [fuentes.md](fuentes.md);
mediciones propias de las 24 portadas en [mediciones.md](mediciones.md).

## Contraste con nuestras mediciones (2026-12-18)

| Hipótesis | Nuestra medición | Resultado |
|---|---|---|
| Franja de 95 a 169 px | 95 (Igualdad) – 169 (Transformación Digital); 130 la más común | Confirmado |
| Logo de 146 a 331 px | 147 – 331 px | Confirmado |
| 26 nombres para Open Sans | 28 nombres distintos en `@font-face` (24 webs, incluye Justicia y La Moncloa) | Confirmado, con nuestra cifra |
| 17 estilos de botón en Transición Ecológica | 21 firmas visuales distintas (método propio) | Confirmado, con nuestra cifra |
| Interior: 16 tamaños de letra y 13 colores | 16 y 13 | Confirmado |
| Al menos 7 gestores de contenidos | SharePoint, Drupal, Liferay, OpenCms, AEM, WordPress y varios sin identificar | Confirmado |
| Aviso de cookies sin rechazar en Sanidad, Transición Ecológica y Derechos Sociales | Confirmado en las tres; en total, 9 de 21 avisos detectados sin «Rechazar» en primera capa | Confirmado y ampliado |
| Sanidad: «si continúa navegando entendemos que acepta» | Texto presente, único botón «Aceptar» | Confirmado |
| Trabajo: aviso de cookies de 769 px rompe el móvil | La portada se ensancha a 769 px en una pantalla de 390 px | Confirmado |
| Inclusión: 18,5 pantallas de scroll en móvil | 18,3 | Confirmado |
| Portada de 22 MB (Transición Ecológica) | 13,9 MB hoy; la más pesada es Hacienda con 15,3 MB | El contenido cambia: usar nuestra cifra y fecha |
| Solo 3 menús marcan la página actual | Nuestro detector solo lo ve en Interior | Revisar a mano |
| La Moncloa | No usa la franja amarilla: cabecera azul propia | Hallazgo nuevo |

## 1. Cabecera: lo único "unificado", y tampoco lo está

| Hallazgo | Dato a comprobar | Verificado |
|---|---|---|
| Resolución en el BOE que reconoce "múltiples y heterogéneos diseños" en las cabeceras y problemas de usabilidad en móvil | Resolución de 16 de junio de 2022 (BOE-A-2022-10301) | |
| Recursos de cabecera solo accesibles desde la red interna de la Administración | imagen.funciona.es | |
| Alto de la franja amarilla | de 95 a 169 px (la mayoría 130) | |
| Ancho del logo | de 146 a 331 px | |
| Alineación de logo y menú en pantalla de 1920 px | ninguna coincide | |
| Hover del menú | comportamiento distinto en cada ministerio | |
| Menú que marca la página actual | solo 3 de 22 | |
| Menú que no cabe y salta a dos líneas | Transformación Digital, entre otros | |

## 2. Tipografía, color y componentes sin decidir

| Hallazgo | Dato a comprobar | Verificado |
|---|---|---|
| Misma tipografía (Open Sans) con nombres distintos en `@font-face` | 26 nombres | |
| Estilos de botón en una sola portada | 17 (Transición Ecológica) | |
| Tamaños de letra / colores de texto en una portada | 16 / 13 (Interior) | |
| Tamaños de tarjeta de noticia entre ministerios | 23 | |
| Portadas tipo "tablón de anuncios" (carrusel + banners + logos) | lo que busca la gente (trámite, cita, teléfono) queda enterrado | |

## 3. Tecnología y coste

| Hallazgo | Dato a comprobar | Verificado |
|---|---|---|
| Gestores de contenidos distintos | al menos 7: SharePoint, Adobe Experience Manager, Drupal, OpenCms, Liferay, WordPress, gestor propio | |
| Contratos de portales web por ministerio | Interior, Transportes, Economía, Transición Ecológica, Agricultura, Defensa, Educación (BOE / Plataforma de Contratación) | |
| Licitaciones con una sola oferta | Economía 2025, Agricultura + Transición Ecológica 2021 | |
| Presupuesto TIC del Estado 2024 / personal técnico propio | ~4.000 M€ / 359 M€ | |
| Normativa visual vigente | Manual de imagen institucional (1999) y Guía de comunicación digital (2013) | |

## 4. Cookies

| Hallazgo | Dato a comprobar | Verificado |
|---|---|---|
| Textos distintos para "aceptar" | 17 | |
| Sin botón de rechazar | Sanidad, Transición Ecológica, Derechos Sociales y Consumo | |
| Aviso que rompe la página en móvil | Trabajo: 769 px de ancho | |

## 5. Rendimiento y mantenimiento de contenido

| Hallazgo | Dato a comprobar | Verificado |
|---|---|---|
| Peso de la portada | de <1 MB (Transportes) a ~22 MB (Transición Ecológica) | |
| Imagen sin optimizar con el nombre de la cámara | ~12 MB (Inclusión) | |
| Imágenes subidas con nombre "WhatsApp Image…" | Industria, Igualdad | |
| Nombres y fechas caducados | servidor de Ciencia con nombre antiguo y tilde rota; efeméride de agosto en noviembre; logo de Vivienda con nombre de otro ministerio | |
| Scroll de portada en móvil | ~18,5 pantallas (Inclusión) | |

## 6. Buscador

Tarea: buscar "organigrama" con el buscador de cada web.

| Ministerio | Resultado a comprobar | Verificado |
|---|---|---|
| Transportes | correcto, primer resultado | |
| Derechos Sociales y Consumo | error 404 | |
| Vivienda | sin resultados (aunque el organigrama está enlazado en el pie) | |
| Sanidad | resultados del antiguo ministerio, tildes rotas | |
| Juventud e Infancia | mismo resultado repetido | |
| La Moncloa | primer resultado: el Senado | |

## 7. Accesibilidad

| Hallazgo | Dato a comprobar | Verificado |
|---|---|---|
| Obligación legal | RD 1112/2018 (EN 301 549 / WCAG 2.1 AA) | |
| Test automático de portadas sin errores | 14 de 21 | |
| Textos alternativos inútiles | enlace al 016 leído como "icono Instagram footer"; imágenes "imagen 1…30"; "Doñana" en otro botón; logos sin nombre; "plan_igualdad" | |
| Observatorio de Accesibilidad Web, informe 2025 | 0 de 25 webs de ministerios plenamente conformes; ~1 % de 398 webs del Estado; cambio de metodología en 2024 | |
| Errores más comunes | estructura de la información, contraste (más de la mitad), textos alternativos | |

## 8. Referentes

| Referente | Dato a comprobar | Verificado |
|---|---|---|
| GOV.UK (Reino Unido) | 1.884 webs unificadas en 2012; ahorro de 60 M£; el design system ahorra ~17 M£/año | |
| DSFR (Francia) | circular de 2023 que obliga a todas las webs del Estado | |
| DESY (Gobierno de Aragón) | sistema propio, abierto, basado en el británico | |
| Australia | tenía sistema y lo abandonó | |
| EE. UU. (USWDS) | ley que lo exige; lo usa menos del 20 % de las webs federales | |

Conclusión de los referentes: un sistema solo funciona si alguien con autoridad
y presupuesto obliga a usarlo. Compulsa no puede obligar; su papel es demostrar
que el sistema existe, es gratis y se puede adoptar cuando venza cada contrato.

## 9. De problema a componente

Cada problema medido se convierte en una pieza del sistema con un antes y
después comprobable.

| Problema | Pieza de Compulsa | Métrica del antes / después |
|---|---|---|
| Cabeceras de 95 a 169 px, logos de 146 a 331 px | `Cabecera` de una sola medida, logo como hueco configurable | alto y ancho fijos |
| Hover y estado activo distintos | `Navegacion` con estado actual obligatorio | 1 comportamiento |
| 26 nombres de fuente, 16 tamaños | tokens tipográficos: 1 familia, escala de 6 pasos | nº de tamaños |
| 13 colores de texto, contraste fallido | tokens de color con contraste AA/AAA verificado; acento por ministerio | ratio de contraste |
| 17 estilos de botón | `Boton`: primario, secundario, terciario | 3 variantes |
| Buscadores rotos y distintos | `Buscador` + etiquetas de "lo más buscado" + página de resultados | tarea "organigrama" |
| 17 avisos de cookies, sin rechazar | `AvisoCookies`: Rechazar igual de visible que Aceptar, responsive | cumple / no cumple |
| 23 tarjetas de noticia | `TarjetaNoticia` en 2 tamaños | 2 variantes |
| Portada tablón de anuncios | patrón de portada: "¿Qué necesitas?" + accesos directos + actualidad | scroll en móvil |
| Imágenes de 12 MB | guía de imagen + componente con tamaños responsive | peso de portada |
| Textos alternativos inútiles | `Imagen` / `Enlace` con nombre accesible obligatorio, lint | errores de lector de pantalla |
| Pie distinto en cada web | `Pie` común | 1 variante |

## 10. Reglas del proyecto

- **Concepto no oficial.** Los ejemplos rediseñados llevan la etiqueta visible
  "Concepto no oficial"; nada funciona como un trámite real.
- **Escudo e identidad.** Revisar la normativa de uso del escudo antes de
  incluirlo; por defecto, el logo es un hueco configurable.
- **Medición propia.** Todas las cifras públicas salen de nuestras propias
  mediciones o de fuentes primarias enlazadas, con fecha.
