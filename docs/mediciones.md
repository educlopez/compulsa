# Mediciones propias de las portadas

Medido el 2026-12-18 con `tools/medicion/medir.mjs` (Chrome headless, escritorio 1440×900 y móvil 390×844, sin interacción ni scroll, sin aceptar cookies). Webs medidas correctamente: 24 de 24.

## Resumen

- Alto de la franja amarilla en escritorio: 95–169 px (medido en píxeles de la captura; con * cuando un aviso de cookies la tapa y se mide por CSS)
- Webs sin franja amarilla: La Moncloa (Presidencia del Gobierno)
- Ancho del logo: 147–331 px
- Nombres distintos de Open Sans en `@font-face`, sumando todas las webs: 28
- Estilos de botón distintos por portada: 1–21
- Tamaños de letra por portada: 5–17 · colores de texto: 3–13
- Peso de la portada: 1,3–15,3 MB
- Avisos de cookies sin opción de rechazar en primera capa: 9 de 21 detectados
- Textos distintos en controles de cookies: 40
- Portadas más anchas que la pantalla del móvil (390 px): Trabajo y Economía Social (769 px)
- Pantallas de scroll en móvil: 4,2–18,3

## Por web

| Web | Franja | Logo | Menú (izq–der, filas, actual) | Botones | Tamaños / colores texto | Peso | Cookies: rechazar | Móvil: ancho / pantallas de scroll | axe (nodos) | Nombres accesibles sospechosos | Gestor |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [Asuntos Exteriores, Unión Europea y Cooperación](https://www.exteriores.gob.es/es/Paginas/index.aspx) | 130 | 331 | — | 4 | 7 / 7 | 5,4 MB | sí | cabe / 7,3 | 5 | 5 | sharepoint |
| [Presidencia, Justicia y Relaciones con las Cortes](https://www.mpr.gob.es/Paginas/index.aspx) | 125 | 287 | — | 4 | 8 / 4 | 1,3 MB | sí | cabe / 8,2 | 0 | 0 | ? |
| [Justicia (portal)](https://www.mjusticia.gob.es/) | 133 | 256 | 605–1275, 1, no | 10 | 9 / 8 | 6,2 MB | sí | cabe / 9,5 | 8 | 0 | liferay |
| [Defensa](https://www.defensa.gob.es/) | 130 | 162 | 411–1320, 1, no | 4 | 9 / 5 | 3,5 MB | **no** | cabe / 8,4 | 0 | 0 | ? |
| [Hacienda](https://www.hacienda.gob.es/es-ES/Paginas/Home.aspx) | 130 | 231 | 672–1428, 1, no | 7 | 17 / 9 | 15,3 MB | **no** | cabe / 10,8 | 5 | 1 | sharepoint |
| [Interior](https://www.interior.gob.es/) | 130 | 172 | 433–1367, 1, sí | 4 | 16 / 13 | 3,9 MB | no detectado | cabe / 8 | 7 | 4 | drupal, opencms |
| [Transportes y Movilidad Sostenible](https://www.transportes.gob.es/) | 130 | 217 | 460–1368, 2, no | 5 | 8 / 7 | 1,5 MB | **no** | cabe / 16,2 | 0 | 0 | drupal |
| [Educación, Formación Profesional y Deportes](https://www.educacionfpydeportes.gob.es/portada.html) | 138* | 311 | — | 3 | 10 / 7 | 1,9 MB | sí | cabe / 5,1 | 0 | 0 | ? |
| [Trabajo y Economía Social](https://www.mites.gob.es/) | 130 | 237 | — | 1 | 12 / 7 | 14,7 MB | **no** | **769 px** / 4,2 | 1 | 0 | opencms |
| [Industria y Turismo](https://www.mintur.gob.es/es-es/Paginas/index.aspx) | 130 | 176 | — | 7 | 14 / 6 | 6,7 MB | sí | cabe / 9,3 | 0 | 0 | sharepoint |
| [Agricultura, Pesca y Alimentación](https://www.mapa.gob.es/es/) | 130* | 233 | 541–1290, 2, no | 2 | 12 / 9 | 3,2 MB | sí | cabe / 6,4 | 0 | 1 | drupal |
| [Política Territorial y Memoria Democrática](https://mptmd.gob.es/) | 145 | 303 | — | 8 | 5 / 4 | 7 MB | sí | cabe / 10,8 | 0 | 5 | aem |
| [Transición Ecológica y el Reto Demográfico](https://www.miteco.gob.es/) | 138* | 262 | 727–1306, 2, no | 21 | 12 / 10 | 13,9 MB | **no** | cabe / 5,8 | 11 | 10 | drupal, aem |
| [Economía, Comercio y Empresa](https://portal.mineco.gob.es/es-es/Paginas/index.aspx) | 130 | 225 | — | 6 | 10 / 9 | 7,2 MB | **no** | cabe / 11,4 | 0 | 0 | sharepoint |
| [Sanidad](https://www.sanidad.gob.es/home.htm) | 130 | 147 | 355–1307, 1, no | 6 | 7 / 8 | 10,6 MB | **no** | cabe / 5,6 | 3 | 3 | ? |
| [Derechos Sociales, Consumo y Agenda 2030](https://www.dsca.gob.es/es) | 153 | 298 | — | 4 | 14 / 4 | 1,9 MB | **no** | cabe / 11,5 | 0 | 0 | drupal |
| [Ciencia, Innovación y Universidades](https://www.ciencia.gob.es/) | 130* | 237 | 29–1404, 4, no | 10 | 13 / 11 | 7,4 MB | sí | cabe / 12,2 | 1 | 1 | ? |
| [Igualdad](https://www.igualdad.gob.es/) | 95 | 150 | 842–1363, 1, no | 4 | 13 / 7 | 4,6 MB | sí | cabe / 8,9 | 0 | 0 | wordpress |
| [Inclusión, Seguridad Social y Migraciones](https://www.inclusion.gob.es/) | 142 | 301 | 257–1387, 1, no | 7 | 13 / 8 | 10,5 MB | no detectado | cabe / 18,3 | 1 | 0 | liferay |
| [Transformación Digital y de la Función Pública](https://digital.gob.es/) | 169 | 289 | — | 9 | 5 / 4 | 8,3 MB | sí | cabe / 11,5 | 0 | 0 | aem |
| [Cultura](https://www.cultura.gob.es/portada.html) | 130 | 167 | 672–1310, 1, no | 8 | 6 / 8 | 6 MB | no detectado | cabe / 5,8 | 5 | 0 | ? |
| [Juventud e Infancia](https://www.juventudeinfancia.gob.es/es) | 121 | 168 | 606–1299, 1, no | 5 | 9 / 6 | 1,4 MB | sí | cabe / 5,2 | 0 | 0 | drupal |
| [Vivienda y Agenda Urbana](https://www.mivau.gob.es/) | 130 | 182 | 706–1338, 2, no | 3 | 10 / 4 | 10,4 MB | **no** | cabe / 12,8 | 1 | 0 | drupal |
| [La Moncloa (Presidencia del Gobierno)](https://www.lamoncloa.gob.es/Paginas/index.aspx) | sin franja | — | — | 4 | 9 / 3 | 3,9 MB | sí | cabe / 11,6 | 0 | 0 | ? |

## Textos de los controles de cookies

- **Asuntos Exteriores, Unión Europea y Cooperación**: «Ver más», «Aceptar», «Rechazar»
- **Presidencia, Justicia y Relaciones con las Cortes**: «Política de cookies», «Aceptar», «Rechazar»
- **Justicia (portal)**: «Consulte la Política de privacidad», «Configuración», «Aceptar todo», «Rechazar todas»
- **Defensa**: «cómo modificar la configuración de las cookies», «Política de cookies», «Aceptar cookies»
- **Hacienda**: «Política de Privacidad», «Aceptar todas las cookies», «Solo cookies propias»
- **Transportes y Movilidad Sostenible**: «De acuerdo», «Configuración de cookies»
- **Educación, Formación Profesional y Deportes**: «aviso legal», «Aceptar», «Rechazar»
- **Trabajo y Economía Social**: «Política de Cookies», «configurar cookies», «aceptar cookies»
- **Industria y Turismo**: «Política de Cookies.», «Aceptar todas», «Rechazar todas», «Gestión de cookies»
- **Agricultura, Pesca y Alimentación**: «Política de Cookies», «Configuración cookies», «Rechazar cookies», «Aceptar todas las cookies»
- **Política Territorial y Memoria Democrática**: «Ver política de cookies», «Rechazar todas las cookies», «Aceptar todas las cookies»
- **Transición Ecológica y el Reto Demográfico**: «Política de Cookies», «Configuración cookies», «Aceptar cookies»
- **Economía, Comercio y Empresa**: «Política de cookies», «ACEPTAR TODAS», «SOLO NECESARIAS», «CONFIGURAR COOKIES»
- **Sanidad**: «Política de cookies», «Aceptar»
- **Derechos Sociales, Consumo y Agenda 2030**: «Política de Cookies», «ACEPTAR»
- **Ciencia, Innovación y Universidades**: «Política de Cookies», «ACEPTAR», «RECHAZAR», «PERSONALIZAR»
- **Igualdad**: «Política de privacidad», «Aceptar», «Rechazar»
- **Transformación Digital y de la Función Pública**: «Ver política de cookies», «Rechazar todas las cookies», «Aceptar todas las cookies»
- **Juventud e Infancia**: «Política de Cookies», «Estadísticas», «GUARDAR PREFERENCIAS», «RECHAZAR TODAS LAS COOKIES», «ACEPTAR TODAS LAS COOKIES», «Revocar consentimiento»
- **Vivienda y Agenda Urbana**: «Ajustar configuración», «OK»
- **La Moncloa (Presidencia del Gobierno)**: «Política de cookies», «Aceptar», «Rechazar»

## Nombres de Open Sans en `@font-face`

`Open Sans`, `Open Sans Bold`, `Open Sans Regular`, `Open Sans Semibold`, `Open Sans webReader`, `OpenSans`, `OpenSans Bold`, `OpenSans Light`, `OpenSans Regular`, `OpenSans Semi Bold`, `OpenSans-Bold`, `OpenSans-BoldItalic`, `OpenSans-Italic`, `OpenSans-Regular`, `OpenSans-SemiBold`, `OpenSansBold`, `OpenSansRegular`, `OpenSansSemibold`, `openSansBold`, `openSansLight`, `openSansRegular`, `openSansSemibold`, `open_sansbold`, `open_sansextrabold`, `open_sansitalic`, `open_sanslight`, `open_sansregular`, `open_sanssemibold`

## Recurso más pesado por portada

- **Asuntos Exteriores, Unión Europea y Cooperación**: 0,6 MB · `2026-08 BANNER EXTERIORES EXPLICA.png`
- **Presidencia, Justicia y Relaciones con las Cortes**: 0,2 MB · `banner-dana-home.png`
- **Justicia (portal)**: 0,4 MB · `recaptcha__es.js`
- **Defensa**: 0,6 MB · `unitegallery.js`
- **Hacienda**: 2,5 MB · `20261009-foto-operación -palma.jpg`
- **Interior**: 1,2 MB · `ministro2.png`
- **Transportes y Movilidad Sostenible**: 0,2 MB · `260929-np-cm-lugo-autorizacion-rehabilitacion-firme-a-6-lugo.png`
- **Educación, Formación Profesional y Deportes**: 0,2 MB · `presentaci-n-proyecto-rd-de-fp.jpg`
- **Trabajo y Economía Social**: 1,6 MB · `main-44DTLGCY.js`
- **Industria y Turismo**: 2,9 MB · `Tur_Canon-rio-Sil-Galicia.jpg`
- **Agricultura, Pesca y Alimentación**: 0,6 MB · `base.js`
- **Política Territorial y Memoria Democrática**: 2,1 MB · `img.png`
- **Transición Ecológica y el Reto Demográfico**: 4,3 MB · `img-4791.png`
- **Economía, Comercio y Empresa**: 2,1 MB · `listado-links-web-part.js`
- **Sanidad**: 3,2 MB · `AF_BajasTemperaturas_20262027_1200x400.png`
- **Derechos Sociales, Consumo y Agenda 2030**: 0,2 MB · `logo.svg`
- **Ciencia, Innovación y Universidades**: 0,5 MB · `pdfmake.min~2026-12-09-06-42-45-882~cache.js`
- **Igualdad**: 1,1 MB · `Post-RRSS-1.jpg`
- **Inclusión, Seguridad Social y Migraciones**: 2,5 MB · `838d2a11-557a-43f1-bb11-f0571756a490`
- **Transformación Digital y de la Función Pública**: 2,0 MB · `img.png`
- **Cultura**: 0,9 MB · `261002-exposicion-cnf-carrusel.png`
- **Juventud e Infancia**: 0,1 MB · `INFORME_DEL_COMITÉ_DE_PERSONAS_EXPERTAS_PARA_EL_DESARROLLO_DE_UN.png`
- **Vivienda y Agenda Urbana**: 4,1 MB · `calculadora_del_alquiler.png`
- **La Moncloa (Presidencia del Gobierno)**: 0,5 MB · `permiso-nacimiento-y-cuidado-menor.png`

## Nombres accesibles sospechosos (enlaces y botones sin texto visible)

- **Asuntos Exteriores, Unión Europea y Cooperación**: «(sin nombre)», «(sin nombre)», «(sin nombre)», «(sin nombre)», «(sin nombre)»
- **Hacienda**: «(sin nombre)»
- **Interior**: «(sin nombre)», «(sin nombre)», «(sin nombre)», «(sin nombre)»
- **Agricultura, Pesca y Alimentación**: «(sin nombre)»
- **Política Territorial y Memoria Democrática**: «(sin nombre)», «(sin nombre)», «(sin nombre)», «(sin nombre)», «(sin nombre)»
- **Transición Ecológica y el Reto Demográfico**: «(sin nombre)», «(sin nombre)», «(sin nombre)», «(sin nombre)», «(sin nombre)»
- **Sanidad**: «Acceso a la web de la Comisión Europea . Se abrirá en una nueva ventana a la página https://ec.europa.eu/info/index_es», «Acceso a la web de la Comisión Europea . Se abrirá en una nueva ventana a la página https://ec.europa.eu/info/index_es», «Acceso a la web de la Comisión Europea . Se abrirá en una nueva ventana a la página https://ec.europa.eu/info/index_es»
- **Ciencia, Innovación y Universidades**: «Estrategias y Planes Estrategias deep_tech»

## Limitaciones

- La franja se detecta por color de fondo amarillo de ancho completo; el menú, por el primer `<nav>` con 3 o más enlaces. Revisar a mano las capturas de `tools/medicion/out/capturas/`.
- El peso incluye solo lo que carga sin hacer scroll; con carga diferida puede ser mayor.
- axe-core detecta solo una parte de los problemas de accesibilidad; no sustituye una revisión manual.
