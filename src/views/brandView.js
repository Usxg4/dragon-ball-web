import { qsa } from "../core/dom.js";

export function renderBrand(brand) {
  if (!brand) return;

  qsa("[data-brand]").forEach((el) => {
    const value = brand[el.dataset.brand];
    if (value) el.textContent = value;
  });

  qsa("[data-brand-href]").forEach((el) => {
    const value = brand[el.dataset.brandHref];
    if (value) el.setAttribute("href", value);
  });
}
