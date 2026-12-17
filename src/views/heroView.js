import { applyHeroBackground, qs } from "../core/dom.js";

/** Pinta los fondos de héroe (Goku Black, Goku, Gohan) desde la capa de datos. */
export function renderHeroes(data) {
  Object.values(data.heroes).forEach((hero) => {
    applyHeroBackground(qs(`#${hero.id}`), hero);
  });
}
