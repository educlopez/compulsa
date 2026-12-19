// Compulsa — aviso de cookies. Guarda la elección y oculta el aviso.
// Sin dependencias. Las tres opciones llaman al mismo flujo.
const CLAVE = "cp-cookies";

export function iniciarAvisoCookies(raiz = document) {
  const aviso = raiz.querySelector("[data-cp-cookies]");
  if (!aviso) return;

  if (localStorage.getItem(CLAVE)) {
    aviso.hidden = true;
    return;
  }

  aviso.hidden = false;
  aviso.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-cp-cookies-eleccion]");
    if (!boton) return;
    const eleccion = boton.dataset.cpCookiesEleccion;
    if (eleccion === "configurar") return; // el enlace lleva a la página de ajustes
    localStorage.setItem(CLAVE, eleccion);
    aviso.hidden = true;
    document.getElementById("contenido")?.focus();
  });
}
