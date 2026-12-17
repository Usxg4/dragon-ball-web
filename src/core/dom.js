/**
 * Helpers de DOM y utilidades de precarga de imágenes.
 * Sin datos de contenido ni animaciones: solo utilidades reutilizables.
 */

export function qs(selector, root = document) {
  return root.querySelector(selector);
}

export function qsa(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

/** Aplica el fondo y su encuadre responsive mediante custom properties CSS. */
export function applyHeroBackground(el, hero) {
  if (!el || !hero) return;
  const url = `url("${hero.img}")`;
  el.style.backgroundImage = url;
  if (hero.position) el.style.setProperty("--bg-pos", hero.position);
  if (hero.mobilePosition) el.style.setProperty("--bg-pos-mobile", hero.mobilePosition);
  // Expone la misma imagen al contenedor para capas ambientales (p. ej. fondo desenfocado de Goku).
  // La URL se resuelve de forma absoluta porque las variables CSS se interpretan
  // respecto a la hoja de estilos donde se usan, no respecto al HTML.
  if (el.parentElement) {
    const absoluteUrl = new URL(hero.img, document.baseURI).href;
    el.parentElement.style.setProperty("--hero-image", `url("${absoluteUrl}")`);
    el.parentElement.style.setProperty("--hero-pos", hero.position || "50% 50%");
  }
}

/** Primera parte del texto de accesibilidad, usada como etiqueta corta. */
export function shortLabel(text) {
  const first = String(text).split(",")[0].trim();
  return first || String(text);
}

/** Divide títulos `.split-title` en letras individuales (`.char`). */
export function splitTitles(root = document) {
  qsa(".split-title", root).forEach((el) => {
    const text = el.textContent.trim();
    el.innerHTML = [...text]
      .map((char) => `<span class="char">${char === " " ? "&nbsp;" : char}</span>`)
      .join("");
  });
}

/** Promesa que resuelve cuando una imagen carga o falla (nunca bloquea). */
export function waitForImage(img) {
  return new Promise((resolve) => {
    if (img.complete) {
      resolve();
      return;
    }
    const done = () => {
      img.removeEventListener("load", done);
      img.removeEventListener("error", done);
      resolve();
    };
    img.addEventListener("load", done);
    img.addEventListener("error", done);
  });
}

/** Precarga explícita de una fuente de imagen (para fondos CSS). */
export function preloadImage(src) {
  const img = new Image();
  const task = waitForImage(img);
  img.src = src;
  return task;
}

/** Espera a las fuentes del documento sin rechazar nunca. */
export function fontsReady() {
  const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  return ready.catch(() => {});
}

/**
 * Reúne las tareas de precarga reales de la página:
 * fondos de héroe + todas las <img> renderizadas + fuentes.
 */
export function collectPreloadTasks(heroSources = []) {
  const heroTasks = heroSources.map(preloadImage);
  const pageImageTasks = Array.from(document.images || []).map(waitForImage);
  return [...heroTasks, ...pageImageTasks, fontsReady()];
}

/**
 * Convierte una lista de tareas en una promesa única con progreso consultable.
 * La promesa devuelta expone `getProgress()` para el preloader.
 */
export function trackAssets(tasks) {
  const total = tasks.length;
  let remaining = total;

  const promise = Promise.all(
    tasks.map((task) =>
      Promise.resolve(task)
        .catch(() => {})
        .finally(() => {
          remaining = Math.max(0, remaining - 1);
        })
    )
  ).then(() => undefined);

  promise.getProgress = () => (total === 0 ? 1 : (total - remaining) / total);
  return promise;
}
