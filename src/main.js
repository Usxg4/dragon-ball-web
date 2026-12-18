import { content, brand, sceneCount, heroSources } from "./data/content.js";
import { splitTitles, collectPreloadTasks, trackAssets } from "./core/dom.js";
import { initKiCursor } from "./core/cursor.js";

import { renderHeroes } from "./views/heroView.js";
import { renderMarquee } from "./views/marqueeView.js";
import { renderDuelCards } from "./views/duelView.js";
import { renderTimeline } from "./views/timelineView.js";
import { renderPiccolo } from "./views/piccoloView.js";
import { renderBrand } from "./views/brandView.js";

import { runPreloader } from "./motion/preloaderMotion.js";
import { initHeroMotion } from "./motion/heroMotion.js";
import { initHorizontalDuel } from "./motion/horizontalDuel.js";
import { initScrollReveals } from "./motion/scrollReveals.js";

function registerPlugins() {
  if (typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
    gsap.ticker.lagSmoothing(0);
    gsap.config({ force3D: false });
    ScrollTrigger.config({ ignoreMobileResize: true });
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
  renderBrand(brand);
  splitTitles();
}

function initMotion() {
  const heroMotion = initHeroMotion();
  initHorizontalDuel();
  initScrollReveals();

  window.ScrollTrigger.refresh();
  return heroMotion;
}

function boot() {
  const hasGsap = registerPlugins();

  renderViews();

  initKiCursor();

  const assetsPromise = trackAssets(collectPreloadTasks(heroSources));
  let heroMotion = null;

  runPreloader(assetsPromise, {
    onPrepare: () => {
      if (hasGsap) heroMotion = initMotion();
    },
    onReveal: () => {
      if (heroMotion && typeof heroMotion.playHeroIntro === "function") {
        heroMotion.playHeroIntro();
      }
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
