/* Web personal · comportamiento común de todas las páginas.
   Sale de src/scripts/app.js del runbook: modo claro/oscuro, animación sí/no,
   desplegable del índice, apariciones al hacer scroll y letras del nombre gigante.
   Se han quitado lo que aquí no hace falta (buscador, pestañas, botones de copiar
   y aviso al servidor local) y los textos de los botones salen de data-* para que
   funcionen en los dos idiomas. */

const raiz = document.documentElement;
const escapar = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// ---------- Modo claro / oscuro ----------
function guardar(clave, valor) { try { localStorage.setItem(clave, valor); } catch (e) { /* sin almacenamiento */ } }
function aplicarModo(modo) {
  raiz.dataset.modo = modo;
  const b = document.getElementById("cambiar-tema");
  if (b) b.textContent = modo === "oscuro" ? b.dataset.textoClaro : b.dataset.textoOscuro;
  guardar("web-modo", modo);
  window.dispatchEvent(new CustomEvent("cambio-modo", { detail: modo }));
}
aplicarModo(raiz.dataset.modo || "oscuro");
document.getElementById("cambiar-tema")?.addEventListener("click", () => aplicarModo(raiz.dataset.modo === "oscuro" ? "claro" : "oscuro"));

// ---------- Animación sí / no (encendida por defecto) ----------
function aplicarMovimiento(reducido) {
  raiz.dataset.movimiento = reducido ? "reducido" : "normal";
  const b = document.getElementById("cambiar-movimiento");
  if (b) b.textContent = reducido ? b.dataset.textoOff : b.dataset.textoOn;
  window.dispatchEvent(new CustomEvent("cambio-movimiento", { detail: reducido }));
  if (reducido) document.querySelectorAll(".revelar").forEach((el) => el.classList.add("visto"));
}
aplicarMovimiento(raiz.dataset.movimiento === "reducido");
document.getElementById("cambiar-movimiento")?.addEventListener("click", () => {
  const reducido = raiz.dataset.movimiento !== "reducido";
  guardar("web-animaciones", reducido ? "no" : "si");
  aplicarMovimiento(reducido);
});

// ---------- Portada: el desplegable de cada entrada se abre hacia donde quepa ----------
document.querySelectorAll(".tec").forEach((tec) => {
  const menu = tec.querySelector(".tec-menu");
  if (!menu) return;
  const decidir = () => {
    const contenedor = tec.parentElement.getBoundingClientRect();
    const caja = tec.getBoundingClientRect();
    const ancho = menu.offsetWidth;
    tec.classList.toggle("hacia-izquierda", caja.left + ancho > contenedor.right + 2);
  };
  tec.addEventListener("pointerenter", decidir);
  tec.addEventListener("focusin", decidir);
});

// ---------- Portada: la barra fija coge fondo en cuanto bajas ----------
const barraPortada = document.querySelector(".portada-hero .barra");
if (barraPortada) {
  const fondo = () => barraPortada.classList.toggle("con-fondo", window.scrollY > 10);
  fondo();
  window.addEventListener("scroll", fondo, { passive: true });
}

// ---------- Aparición al hacer scroll ----------
const revelables = document.querySelectorAll(".revelar");
if (raiz.dataset.movimiento === "reducido" || !("IntersectionObserver" in window)) {
  revelables.forEach((el) => el.classList.add("visto"));
} else {
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); obs.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  revelables.forEach((el) => obs.observe(el));
}

// ---------- Portada: letras del nombre gigante ----------
const gigante = document.querySelector(".nombre-gigante");
if (gigante) {
  gigante.innerHTML = gigante.textContent.split("").map((c, i) =>
    '<span class="letra" style="animation-delay:' + (0.25 + i * 0.05) + 's">' + escapar(c) + "</span>").join("");
}
