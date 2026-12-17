import { qs } from "../core/dom.js";

/** Inyecta las tarjetas 01–04 del scroll horizontal en #horizontal-track. */
export function renderDuelCards(cards) {
  const track = qs("#horizontal-track");
  if (!track) return;

  cards.forEach((card) => {
    const statsHtml = card.stats
      .map(
        (stat) => `
        <div class="stat-item">
          <div class="stat-row-header">
            <span>${stat.name}</span>
            <span>${stat.value}</span>
          </div>
          <div class="stat-track">
            <div class="stat-fill" data-value="${stat.value}"></div>
          </div>
        </div>`
      )
      .join("");

    const article = document.createElement("article");
    article.className = "duel-card";
    article.dataset.num = card.num;
    article.style.setProperty("--card-accent", card.accent);
    article.innerHTML = `
      <div class="duel-card-media">
        <img src="${card.img}" alt="${card.alt || card.badge + " — " + card.title}" width="${card.width || 1920}" height="${card.height || 1080}" style="object-position:${card.position || "50% 50%"}" draggable="false" />
        <span class="duel-badge">${card.badge}</span>
      </div>
      <div class="duel-card-body">
        <div class="duel-number">${card.num}</div>
        <h3>${card.title}</h3>
        <p>${card.desc}</p>
        <div class="stats-list">${statsHtml}</div>
      </div>
    `;
    track.appendChild(article);
  });
}
