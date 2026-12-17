/**
 * Scroll horizontal fijado con GSAP ScrollTrigger para la sección Duelo:
 * track desplazable, HUD (progreso + contador), disparo de barras de stats
 * y pausa del avance mientras la tarjeta está visible.
 */
export function initHorizontalDuel() {
  const gsap = window.gsap;
  if (!gsap) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const horizontalSection = document.querySelector(".horizontal-section");
  const horizontalTrack = document.getElementById("horizontal-track");
  if (!horizontalSection || !horizontalTrack) return;

  const hudFill = document.getElementById("hud-fill");
  const hudCount = document.getElementById("hud-count");
  const duelCards = Array.from(document.querySelectorAll(".duel-card"));
  let horizontalTween = null;

  const getScrollAmount = () => Math.min(0, -(horizontalTrack.scrollWidth - window.innerWidth));

  // HUD (barra + contador) y disparo de las barras de stats según la tarjeta visible
  const updateHorizontalHud = () => {
    const progress = horizontalTween ? Math.max(0, Math.min(1, horizontalTween.progress())) : 0;
    if (hudFill) hudFill.style.width = `${(progress * 100).toFixed(1)}%`;

    const mid = window.innerWidth / 2;
    let activeIdx = 0;
    let bestDist = Infinity;

    duelCards.forEach((card, i) => {
      const rect = card.getBoundingClientRect();
      const dist = Math.abs((rect.left + rect.right) / 2 - mid);
      if (dist < bestDist) {
        bestDist = dist;
        activeIdx = i;
      }

      // Las barras despiertan cuando la tarjeta asoma por el borde derecho del viewport
      const visibleVertically = rect.bottom > 0 && rect.top < window.innerHeight;
      if (visibleVertically && rect.left < window.innerWidth * 0.62 && card.dataset.statsAnimated !== "true") {
        card.dataset.statsAnimated = "true";
        gsap.to(card.querySelectorAll(".stat-fill"), {
          width: (_, target) => `${target.dataset.value}%`,
          duration: reduceMotion ? 0.01 : 0.9,
          stagger: reduceMotion ? 0 : 0.12,
          ease: "power2.out",
          overwrite: "auto"
        });
      }
    });

    if (hudCount && duelCards.length) {
      const num =
        duelCards[activeIdx].querySelector(".duel-number")?.textContent.trim() ||
        String(activeIdx + 1).padStart(2, "0");
      const text = `${num} / ${String(duelCards.length).padStart(2, "0")}`;
      if (hudCount.textContent !== text) hudCount.textContent = text;
    }
  };

  horizontalTween = gsap.to(horizontalTrack, {
    x: getScrollAmount,
    ease: "none",
    onUpdate: updateHorizontalHud,
    scrollTrigger: {
      trigger: horizontalSection,
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
      anticipatePin: 1,
      end: () => `+=${Math.abs(getScrollAmount())}`,
      onRefresh: updateHorizontalHud
    }
  });
  updateHorizontalHud();
}
