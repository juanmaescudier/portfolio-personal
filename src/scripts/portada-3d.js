/* ~/ganka/runbook · fondo 3D de la portada.
   Un campo de nodos conectados que ocupa todo el ancho de la ventana. Está casi quieto:
   solo respira un poco y sigue al ratón con suavidad. Por los enlaces viajan «paquetes»
   naranjas, despacio, y tienden a ir hacia el lado al que mueves el ratón.
   Usa Three.js (paquete npm «three»), empaquetado por Astro en el build.
   Si no hay WebGL, se queda la trama de puntos de respaldo.
   Ajustes rápidos: el objeto AJUSTES de abajo. */
import * as THREE from "three";

const AJUSTES = {
  densidad: 2.3,         // nodos por unidad de superficie visible (más = más tupido)
  profundidad: 5,        // grosor del campo hacia el fondo
  hueco: 0.65,           // 0 a 1: cuánto se vacía la zona central, detrás del texto
  distanciaEnlace: 1.35, // a partir de qué distancia se conectan dos nodos
  seguirRaton: 0.035,    // suavidad con la que el campo sigue al ratón (más bajo = más suave)
  inclinacion: 0.12,     // cuánto se inclina el campo hacia el ratón (radianes)
  desplazamiento: 0.5,   // cuánto se desplaza el campo hacia el ratón
  radioRaton: 0.26,      // zona naranja alrededor del ratón (coordenadas de pantalla, -1 a 1)
  paquetes: 16,          // puntos naranjas que viajan por los enlaces
  velocidadPaquete: [0.0025, 0.006], // mínima y máxima (fracción de enlace por fotograma)
  entrada: 2.4,          // segundos que tarda el campo en formarse
};

const hero = document.querySelector(".portada-hero");
const contenedor = document.getElementById("escena");
// Lo decide app.js: animación encendida por defecto, botón «animación» para apagarla
const reducido = () => document.documentElement.dataset.movimiento === "reducido";

if (hero && contenedor) iniciar();

function leerColores() {
  const css = getComputedStyle(document.documentElement);
  const c = (v) => new THREE.Color(css.getPropertyValue(v).trim());
  return { tinta: c("--tinta"), acento: c("--acento"), papel: c("--papel") };
}

function iniciar() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch (e) {
    return; // sin WebGL: se queda la trama de respaldo
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  contenedor.appendChild(renderer.domElement);
  hero.classList.add("con-3d");

  let colores = leerColores();
  const escena = new THREE.Scene();
  escena.fog = new THREE.Fog(colores.papel, 9, 17);
  const camara = new THREE.PerspectiveCamera(50, contenedor.clientWidth / contenedor.clientHeight, 0.1, 60);
  camara.position.set(0, 0, 10.5);

  // Tamaño visible del plano z = 0 para la ventana actual
  const altoVisible = 2 * camara.position.z * Math.tan(THREE.MathUtils.degToRad(camara.fov / 2));
  const anchoBase = altoVisible * camara.aspect;

  // ---- Nodos repartidos por toda la ventana (algo más grande, para que no se vean los bordes) ----
  const anchoCampo = anchoBase * 1.15, altoCampo = altoVisible * 1.15;
  const N = Math.round(anchoCampo * altoCampo * AJUSTES.densidad);
  const base = [], inicio = [], fase = [];
  while (base.length < N) {
    const x = (Math.random() - 0.5) * anchoCampo;
    const y = (Math.random() - 0.5) * altoCampo;
    // Zona central más vacía (elipse detrás del lema y el buscador)
    const e = (x / (anchoBase * 0.28)) ** 2 + (y / (altoVisible * 0.26)) ** 2;
    if (e < 1 && Math.random() < AJUSTES.hueco) continue;
    const z = (Math.random() - 0.65) * AJUSTES.profundidad;
    base.push(new THREE.Vector3(x, y, z));
    inicio.push(new THREE.Vector3(x * 0.2, y * 0.2, -12 - Math.random() * 10));
    fase.push(Math.random() * Math.PI * 2);
  }
  const actual = base.map((v) => v.clone());

  const geoNodos = new THREE.BufferGeometry();
  const posNodos = new Float32Array(N * 3), colNodos = new Float32Array(N * 3);
  geoNodos.setAttribute("position", new THREE.BufferAttribute(posNodos, 3));
  geoNodos.setAttribute("color", new THREE.BufferAttribute(colNodos, 3));

  const punto = document.createElement("canvas");
  punto.width = punto.height = 64;
  const ctx = punto.getContext("2d");
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(32, 32, 26, 0, Math.PI * 2); ctx.fill();
  const texturaPunto = new THREE.CanvasTexture(punto);

  const nodos = new THREE.Points(geoNodos, new THREE.PointsMaterial({
    size: 0.1, vertexColors: true, map: texturaPunto, alphaTest: 0.5, sizeAttenuation: true,
  }));

  // ---- Enlaces entre nodos cercanos ----
  const pares = [];
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    if (base[i].distanceTo(base[j]) < AJUSTES.distanciaEnlace) pares.push([i, j]);
  }
  const geoEnlaces = new THREE.BufferGeometry();
  const posEnlaces = new Float32Array(pares.length * 6), colEnlaces = new Float32Array(pares.length * 6);
  geoEnlaces.setAttribute("position", new THREE.BufferAttribute(posEnlaces, 3));
  geoEnlaces.setAttribute("color", new THREE.BufferAttribute(colEnlaces, 3));
  const matEnlaces = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.42, depthWrite: false });
  const enlaces = new THREE.LineSegments(geoEnlaces, matEnlaces);

  // ---- Paquetes que viajan por los enlaces ----
  // Al nacer, cada paquete elige el sentido que más se parece al movimiento reciente del ratón.
  const raton = { x: 0, y: 0, dentro: false, vx: 0 };
  const P = Math.min(AJUSTES.paquetes, pares.length);
  const [vMin, vMax] = AJUSTES.velocidadPaquete;
  function nuevoPaquete(p) {
    p.par = Math.floor(Math.random() * pares.length);
    p.t = 0;
    p.vel = vMin + Math.random() * (vMax - vMin);
    const [i, j] = pares[p.par];
    const haciaDerecha = base[j].x > base[i].x;
    if (Math.abs(raton.vx) > 0.002) p.sentido = (raton.vx > 0) === haciaDerecha; // sigue al ratón
    else p.sentido = Math.random() < 0.5;
    return p;
  }
  const paquetes = Array.from({ length: P }, () => {
    const p = nuevoPaquete({});
    p.t = Math.random(); // que no empiecen todos a la vez
    return p;
  });
  const geoPaquetes = new THREE.BufferGeometry();
  const posPaquetes = new Float32Array(P * 3);
  geoPaquetes.setAttribute("position", new THREE.BufferAttribute(posPaquetes, 3));
  const matPaquetes = new THREE.PointsMaterial({ size: 0.19, color: colores.acento, map: texturaPunto, alphaTest: 0.5, transparent: true });
  const puntosPaquetes = new THREE.Points(geoPaquetes, matPaquetes);

  const grupo = new THREE.Group();
  grupo.add(enlaces, nodos, puntosPaquetes);
  escena.add(grupo);

  // ---- Ratón ----
  window.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 2 - 1;
    raton.vx = raton.vx * 0.7 + (x - raton.x) * 0.3; // dirección horizontal reciente
    raton.x = x;
    raton.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    raton.dentro = e.clientY >= r.top && e.clientY <= r.bottom;
  }, { passive: true });
  document.addEventListener("pointerleave", () => { raton.dentro = false; });

  window.addEventListener("cambio-modo", () => {
    colores = leerColores();
    escena.fog.color.copy(colores.papel);
    matPaquetes.color.copy(colores.acento);
    if (!corriendo) dibujar(performance.now());
  });

  // ---- Tamaño: el campo se estira para cubrir siempre todo el ancho ----
  function ajustarTamano() {
    const w = contenedor.clientWidth, h = contenedor.clientHeight;
    renderer.setSize(w, h, false);
    camara.aspect = w / h;
    camara.updateProjectionMatrix();
    grupo.scale.x = Math.max(0.6, (altoVisible * camara.aspect) / anchoBase);
    if (!corriendo) dibujar(performance.now());
  }

  // ---- Bucle ----
  const calor = new Float32Array(N);
  const tmp = new THREE.Vector3(), mezcla = new THREE.Color();
  const sigue = { rx: 0, ry: 0, px: 0, py: 0 };
  const t0 = performance.now();
  const facilitar = (x) => 1 - Math.pow(1 - x, 3);

  function dibujar(ahora) {
    const quieto = reducido();
    const seg = (ahora - t0) / 1000;
    const avance = quieto ? 1 : facilitar(Math.min(1, seg / AJUSTES.entrada));

    // Formación inicial + respiración lenta de cada nodo
    for (let i = 0; i < N; i++) {
      actual[i].lerpVectors(inicio[i], base[i], avance);
      if (!quieto) {
        actual[i].x += 0.05 * Math.sin(seg * 0.35 + fase[i]);
        actual[i].y += 0.05 * Math.cos(seg * 0.3 + fase[i] * 1.3);
      }
      posNodos.set([actual[i].x, actual[i].y, actual[i].z], i * 3);
    }

    // Sigue al ratón: ratón a la derecha → el campo se inclina y se desplaza a la derecha;
    // ratón arriba → hacia arriba.
    const objetivo = raton.dentro && !quieto ? raton : { x: 0, y: 0 };
    const k = AJUSTES.seguirRaton;
    sigue.ry += (objetivo.x * AJUSTES.inclinacion - sigue.ry) * k;
    sigue.rx += (-objetivo.y * AJUSTES.inclinacion - sigue.rx) * k;
    sigue.px += (objetivo.x * AJUSTES.desplazamiento - sigue.px) * k;
    sigue.py += (objetivo.y * AJUSTES.desplazamiento * 0.6 - sigue.py) * k;
    grupo.rotation.set(sigue.rx, sigue.ry, 0);
    grupo.position.x = sigue.px;
    grupo.position.y = sigue.py;
    raton.vx *= 0.96; // la «dirección» del ratón se olvida poco a poco

    // Al hacer scroll, el campo se aleja y se desvanece
    const desplazado = Math.min(1, window.scrollY / Math.max(1, hero.offsetHeight));
    grupo.position.z = -desplazado * 6;
    renderer.domElement.style.opacity = String(1 - desplazado * 0.85);
    grupo.updateMatrixWorld();

    // Zona naranja alrededor del ratón (se calcula en pantalla)
    const aspecto = camara.aspect;
    for (let i = 0; i < N; i++) {
      tmp.copy(actual[i]).applyMatrix4(grupo.matrixWorld).project(camara);
      const d = Math.hypot((tmp.x - raton.x) * aspecto, tmp.y - raton.y);
      const h = raton.dentro && d < AJUSTES.radioRaton ? 1 - d / AJUSTES.radioRaton : 0;
      calor[i] = Math.max(h, calor[i] * 0.95);
      mezcla.copy(colores.tinta).lerp(colores.acento, calor[i]);
      colNodos.set([mezcla.r, mezcla.g, mezcla.b], i * 3);
    }

    // Enlaces
    for (let n = 0; n < pares.length; n++) {
      const [i, j] = pares[n], a = actual[i], b = actual[j];
      posEnlaces.set([a.x, a.y, a.z, b.x, b.y, b.z], n * 6);
      mezcla.copy(colores.tinta).lerp(colores.acento, Math.max(calor[i], calor[j]));
      colEnlaces.set([mezcla.r, mezcla.g, mezcla.b, mezcla.r, mezcla.g, mezcla.b], n * 6);
    }
    matEnlaces.opacity = 0.42 * avance;

    // Paquetes
    for (let n = 0; n < P; n++) {
      const p = paquetes[n];
      if (!quieto) p.t += p.vel;
      if (p.t >= 1) nuevoPaquete(p);
      const [i, j] = pares[p.par];
      const desde = p.sentido ? actual[i] : actual[j], hasta = p.sentido ? actual[j] : actual[i];
      tmp.lerpVectors(desde, hasta, p.t);
      posPaquetes.set([tmp.x, tmp.y, tmp.z], n * 3);
    }
    matPaquetes.opacity = avance;

    geoNodos.attributes.position.needsUpdate = true;
    geoNodos.attributes.color.needsUpdate = true;
    geoEnlaces.attributes.position.needsUpdate = true;
    geoEnlaces.attributes.color.needsUpdate = true;
    geoPaquetes.attributes.position.needsUpdate = true;
    renderer.render(escena, camara);
  }

  // Solo anima si la pestaña está visible y la portada está en pantalla
  let corriendo = false, enPantalla = true, id = 0;
  function bucle(ahora) {
    dibujar(ahora);
    id = requestAnimationFrame(bucle);
  }
  function decidir() {
    const debe = !reducido() && enPantalla && !document.hidden;
    if (debe && !corriendo) { corriendo = true; id = requestAnimationFrame(bucle); }
    if (!debe && corriendo) { corriendo = false; cancelAnimationFrame(id); }
  }
  document.addEventListener("visibilitychange", decidir);
  window.addEventListener("cambio-movimiento", () => { decidir(); if (!corriendo) dibujar(performance.now()); });
  new IntersectionObserver(([e]) => { enPantalla = e.isIntersecting; decidir(); }).observe(hero);
  new ResizeObserver(ajustarTamano).observe(contenedor);

  ajustarTamano();
  decidir();
}
