// Compulsa — cabecera: idioma, búsqueda, submenús y menú móvil.
//
// Sin JavaScript la cabecera funciona con enlaces normales: cada apartado
// del menú lleva a su página y la búsqueda está siempre visible.
// Este script la mejora:
//   - un enlace con data-cp-submenu="id" pasa a ser un botón que abre ese submenú
//   - un botón con data-cp-desplegable abre el panel de su aria-controls
//     (data-cp-desplegable="fijo": no se cierra al pulsar fuera)
//   - el botón data-cp-menu-movil abre navegación y utilidades en móvil
// Solo hay un panel abierto a la vez; Escape lo cierra y devuelve el foco.

export function iniciarCabecera(cabecera = document.querySelector(".cp-cabecera")) {
  if (!cabecera) return;
  document.documentElement.classList.add("cp-js");

  // Apartados con submenú: enlace -> botón
  for (const enlace of cabecera.querySelectorAll("a[data-cp-submenu]")) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = enlace.className;
    boton.dataset.cpDesplegable = "";
    boton.setAttribute("aria-controls", enlace.dataset.cpSubmenu);
    if (enlace.hasAttribute("aria-current")) boton.setAttribute("aria-current", "true");
    boton.append(...enlace.childNodes);
    const flecha = document.createElement("span");
    flecha.className = "cp-flecha";
    flecha.setAttribute("aria-hidden", "true");
    boton.append(flecha);
    enlace.replaceWith(boton);
  }

  const botones = [...cabecera.querySelectorAll("[data-cp-desplegable]")];
  const paneles = [...new Set(botones.map((b) => b.getAttribute("aria-controls")))]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const botonesDe = (panel) => botones.filter((b) => b.getAttribute("aria-controls") === panel.id);
  const fijo = (panel) => botonesDe(panel).some((b) => b.dataset.cpDesplegable === "fijo");
  const abierto = (panel) => !panel.hidden;

  function poner(panel, abrir) {
    panel.hidden = !abrir;
    for (const b of botonesDe(panel)) b.setAttribute("aria-expanded", String(abrir));
  }

  for (const panel of paneles) poner(panel, false);

  for (const boton of botones) {
    boton.addEventListener("click", () => {
      const panel = document.getElementById(boton.getAttribute("aria-controls"));
      const abrir = !abierto(panel);
      for (const otro of paneles) if (otro !== panel && !fijo(otro)) poner(otro, false);
      poner(panel, abrir);
      if (abrir) panel.querySelector("input")?.focus();
    });
  }

  const menuMovil = cabecera.querySelector("[data-cp-menu-movil]");
  if (menuMovil) {
    menuMovil.setAttribute("aria-expanded", "false");
    menuMovil.addEventListener("click", () => {
      const abrir = menuMovil.getAttribute("aria-expanded") !== "true";
      menuMovil.setAttribute("aria-expanded", String(abrir));
      cabecera.toggleAttribute("data-menu-abierto", abrir);
      const texto = menuMovil.querySelector("[data-cp-texto]");
      if (texto) texto.textContent = abrir ? "Cerrar" : "Menú";
    });
  }

  document.addEventListener("keydown", (evento) => {
    if (evento.key !== "Escape") return;
    const panel = paneles.find((p) => abierto(p) && !fijo(p)) ?? paneles.find(abierto);
    if (!panel) return;
    poner(panel, false);
    botonesDe(panel).find((b) => b.offsetParent !== null)?.focus();
  });

  document.addEventListener("click", (evento) => {
    for (const panel of paneles) {
      if (!abierto(panel) || fijo(panel)) continue;
      if (panel.contains(evento.target) || botonesDe(panel).some((b) => b.contains(evento.target))) continue;
      poner(panel, false);
    }
  });
}
