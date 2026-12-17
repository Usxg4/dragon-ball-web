import { qs } from "../core/dom.js";

/** Inyecta la línea de tiempo vertical en #timeline-list. */
export function renderTimeline(items) {
  const timelineList = qs("#timeline-list");
  if (!timelineList) return;

  timelineList.innerHTML = items
    .map((item, idx) => {
      const reversed = idx % 2 === 1 ? "is-reversed" : "";
      return `
        <article class="timeline-item ${reversed} reveal-up" style="--step-color:${item.accent}; --dot-color:${item.accent}">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="timeline-media">
            <img src="${item.img}" alt="${item.alt || item.title + " — " + item.saga}" width="${item.width || 1280}" height="${item.height || 800}" style="object-position:${item.position || "50% 50%"}" draggable="false" />
          </div>
          <div class="timeline-text">
            <div class="timeline-meta">
              <span class="timeline-step">${item.chapter}</span>
              <span class="timeline-saga">${item.saga}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
          </div>
        </article>
      `;
    })
    .join("");
}
