import { qs, shortLabel } from "../core/dom.js";

/** Renderiza una fila del carrusel (duplicada para el bucle sin saltos). */
function fillMarqueeRow(containerId, items) {
  const el = qs(`#${containerId}`);
  if (!el) return;
  const doubled = [...items, ...items];
  el.innerHTML = doubled
    .map(
      (item) => `
        <div class="gallery-thumb" data-label="${item.alt}">
          <img src="${item.img}" alt="${item.alt}" width="480" height="480" style="object-position:${item.position || "50% 50%"}" draggable="false" />
          <span class="gallery-label" aria-hidden="true">${item.label || shortLabel(item.alt)}</span>
        </div>`
    )
    .join("");
}

/** Doble galería infinita, marquesina de kanjis y contador real de escenas. */
export function renderMarquee(data, sceneCount) {
  fillMarqueeRow("marquee-row-1", data.marqueeRow1);
  fillMarqueeRow("marquee-row-2", data.marqueeRow2);

  const sceneCounter = qs("#scene-counter");
  if (sceneCounter && typeof sceneCount === "number") {
    sceneCounter.dataset.target = String(sceneCount);
  }

  const kanjiTrack = qs("#kanji-marquee");
  if (!kanjiTrack) return;
  const repeatedWords = [...data.kanjiWords, ...data.kanjiWords];
  kanjiTrack.innerHTML = repeatedWords
    .map((item) => `<span class="marquee-word ${item.outline ? "outline" : ""}">${item.text}</span>`)
    .join("");
}
