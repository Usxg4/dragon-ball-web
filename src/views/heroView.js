import { applyHeroBackground, qs } from "../core/dom.js";

export function renderHeroes(data) {
  Object.values(data.heroes).forEach((hero) => {
    applyHeroBackground(qs(`#${hero.id}`), hero);
  });
}
