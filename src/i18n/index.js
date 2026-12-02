/* Idiomas y rutas. Cada página existe en /es/ y en /en/; las dos salen de la misma vista. */
import { TEXTOS } from "./textos.js";

export const IDIOMAS = ["es", "en"];
const CV = "/docs/Juan-Manuel-Escudier-CV-2026-10-28.pdf";

export const RUTAS = {
  es: {
    inicio: "/es/",
    competencias: "/es/competencias/",
    proyectos: "/es/proyectos/",
    contacto: "/es/contacto/",
    "jazz-en-la-jungla": "/es/proyectos/jazz-en-la-jungla/",
    "linux-aws-home-lab": "/es/proyectos/linux-aws-home-lab/",
    "docker-lab": "/es/proyectos/docker-lab/",
    cv: CV,
  },
  en: {
    inicio: "/en/",
    competencias: "/en/skills/",
    proyectos: "/en/projects/",
    contacto: "/en/contact/",
    "jazz-en-la-jungla": "/en/projects/jazz-en-la-jungla/",
    "linux-aws-home-lab": "/en/projects/linux-aws-home-lab/",
    "docker-lab": "/en/projects/docker-lab/",
    cv: CV,
  },
};

/** Devuelve t(clave) para un idioma. Si falta una clave, el build falla: así no se cuela un texto vacío. */
export function traductor(idioma) {
  return (clave) => {
    const valor = TEXTOS[clave]?.[idioma];
    if (valor === undefined) throw new Error(`Falta el texto «${clave}» en ${idioma}`);
    return valor;
  };
}

export const rutas = (idioma) => RUTAS[idioma];
export const otroIdioma = (idioma) => (idioma === "es" ? "en" : "es");
