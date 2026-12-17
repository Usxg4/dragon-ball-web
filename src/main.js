/**
 * Dragon Ball — ¿Justicia o Poder?
 * Orquestador único: vistas → cursor → preloader → capa de movimiento.
 */
import { content, sceneCount, heroSources } from "./data/content.js";
import { splitTitles, collectPreloadTasks, trackAssets } from "./core/dom.js";
import { initKiCursor } from "./core/cursor.js";

import { renderHeroes } from "./views/heroView.js";
import { renderMarquee } from "./views/marqueeView.js";
import { renderDuelCards } from "./views/duelView.js";
import { renderTimeline } from "./views/timelineView.js";
import { renderPiccolo } from "./views/piccoloView.js";

import { runPreloader } from "./motion/preloaderMotion.js";
import { initHeroMotion } from "./motion/heroMotion.js";
import { initHorizontalDuel } from "./motion/horizontalDuel.js";
import { initScrollReveals } from "./motion/scrollReveals.js";

function registerPlugins() {
  if (typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
    window.gsap.registerPlugin(window.ScrollTrigger);
    return true;
  }
  return false;
}

function renderViews() {
  renderHeroes(content);
  renderMarquee(content, sceneCount);
  renderDuelCards(content.duelCards);
  renderTimeline(content.timeline);
  renderPiccolo(content.piccolo);
  splitTitles();
}

function initMotion() {
  initHeroMotion();
  initHorizontalDuel();
  initScrollReveals();
  window.ScrollTrigger.refresh();
}

function boot() {
  const hasGsap = registerPlugins();

  // 1) Capa de presentación
  renderViews();

  // 2) Cursor Ki (mismo comportamiento que el script original)
  initKiCursor();

  // 3) Preloader sincronizado con la carga real de assets
  const assetsPromise = trackAssets(collectPreloadTasks(heroSources));
  runPreloader(assetsPromise, () => {
    // 4) Capa de movimiento (solo si GSAP + ScrollTrigger están disponibles)
    if (hasGsap) initMotion();
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
