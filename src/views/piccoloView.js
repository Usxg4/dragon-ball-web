import { qs } from "../core/dom.js";

/** Pinta las dos piezas principales y el trío de Piccolo desde la capa de datos. */
export function renderPiccolo(piccolo) {
  const mainImg = qs("#piccolo-main-img");
  if (mainImg && piccolo.main) {
    mainImg.src = piccolo.main.img;
    mainImg.style.objectPosition = piccolo.main.position || "50% 50%";
  }

  const floatImg = qs("#piccolo-float-img");
  if (floatImg && piccolo.float) {
    floatImg.src = piccolo.float.img;
    floatImg.style.objectPosition = piccolo.float.position || "50% 50%";
  }

  const trioContainer = qs("#piccolo-trio");
  if (!trioContainer) return;
  trioContainer.innerHTML = piccolo.trio
    .map(
      (item, idx) => `
        <article class="trio-card reveal-up">
          <span class="trio-index" aria-hidden="true">0${idx + 1}</span>
          <img src="${item.img}" alt="${item.alt || item.title + " — " + item.subtitle}" width="${item.width || 900}" height="${item.height || 675}" style="object-position:${item.position || "50% 50%"}" draggable="false" />
          <div class="trio-caption">
            <strong>${item.title}</strong>
            <span>${item.subtitle}</span>
          </div>
        </article>`
    )
    .join("");
}
