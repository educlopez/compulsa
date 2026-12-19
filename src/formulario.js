// Compulsa — validación de formularios.
//
// Usa la validación nativa del navegador (required, type, pattern) pero
// muestra los errores con los componentes de Compulsa:
//   - mensaje encima de cada campo, enlazado con aria-describedby
//   - resumen de errores arriba, que recibe el foco
//   - "Error: " delante del título de la página
// Cada campo puede dar su propio texto con data-cp-error-vacio y
// data-cp-error-formato. Los campos con el mismo data-cp-grupo (por
// ejemplo, día, mes y año) dan un solo error. En los ejemplos, un
// formulario con data-cp-siguiente navega a esa página sin enviar nada.

export function iniciarFormulario(formulario) {
  const resumen = document.querySelector(formulario.dataset.cpResumen ?? "[data-cp-resumen-errores]");
  const tituloOriginal = document.title;
  formulario.noValidate = true;

  formulario.addEventListener("submit", (evento) => {
    limpiar(formulario);
    const errores = [...formulario.elements]
      .filter((control) => control.willValidate && !control.checkValidity())
      .filter(primeroDeCadaGrupo())
      .map((control) => ({ control, mensaje: mensajePara(control) }));

    if (!errores.length) {
      // Ejemplos estáticos: ir al siguiente paso sin enviar datos
      if (formulario.dataset.cpSiguiente) {
        evento.preventDefault();
        window.location.href = formulario.dataset.cpSiguiente;
      }
      return;
    }
    evento.preventDefault();
    errores.forEach(marcar);
    if (resumen) mostrarResumen(resumen, errores);
    document.title = `Error: ${tituloOriginal}`;
  });
}

function primeroDeCadaGrupo() {
  const vistos = new Set();
  return (control) => {
    const grupo = control.dataset.cpGrupo
      ?? (control.type === "radio" || control.type === "checkbox" ? control.name : null);
    if (!grupo) return true;
    if (vistos.has(grupo)) return false;
    vistos.add(grupo);
    return true;
  };
}

function mensajePara(control) {
  const d = control.dataset;
  if (control.validity.valueMissing) return d.cpErrorVacio ?? "Este campo es obligatorio";
  return d.cpErrorFormato ?? "El formato no es válido";
}

function grupoDe(control) {
  return control.closest(".cp-campo");
}

function marcar({ control, mensaje }) {
  const grupo = grupoDe(control);
  if (!grupo) return;
  grupo.classList.add("cp-campo--error");
  const id = `${control.id || control.name}-error`;
  const aviso = document.createElement("p");
  aviso.className = "cp-mensaje-error";
  aviso.id = id;
  aviso.dataset.cpGenerado = "";
  aviso.innerHTML = `<span class="cp-oculto">Error:</span> `;
  aviso.append(mensaje);
  const ancla = grupo.querySelector(".cp-opciones, .cp-fecha, .cp-entrada, .cp-selector, .cp-area, .cp-subida");
  ancla?.before(aviso);
  const controles = control.dataset.cpGrupo
    ? grupo.querySelectorAll(`[data-cp-grupo="${CSS.escape(control.dataset.cpGrupo)}"]`)
    : control.type === "radio" || control.type === "checkbox"
      ? grupo.querySelectorAll(`[name="${CSS.escape(control.name)}"]`)
      : [control];
  for (const c of controles) {
    c.setAttribute("aria-invalid", "true");
    c.setAttribute("aria-describedby", [c.getAttribute("aria-describedby"), id].filter(Boolean).join(" "));
  }
}

function limpiar(formulario) {
  for (const aviso of formulario.querySelectorAll("[data-cp-generado]")) {
    const id = aviso.id;
    for (const c of formulario.querySelectorAll(`[aria-describedby~="${id}"]`)) {
      const resto = c.getAttribute("aria-describedby").split(" ").filter((x) => x !== id).join(" ");
      resto ? c.setAttribute("aria-describedby", resto) : c.removeAttribute("aria-describedby");
      c.removeAttribute("aria-invalid");
    }
    aviso.remove();
  }
  for (const g of formulario.querySelectorAll(".cp-campo--error")) g.classList.remove("cp-campo--error");
}

function mostrarResumen(resumen, errores) {
  const lista = resumen.querySelector(".cp-resumen-errores__lista");
  lista.replaceChildren(
    ...errores.map(({ control, mensaje }) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = `#${control.id}`;
      a.textContent = mensaje;
      a.addEventListener("click", (e) => {
        e.preventDefault();
        control.focus();
        grupoDe(control)?.scrollIntoView({ block: "start" });
      });
      li.append(a);
      return li;
    }),
  );
  resumen.hidden = false;
  resumen.focus();
}
