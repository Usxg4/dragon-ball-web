export function initHorizontalDuel() {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const horizontalSection = document.querySelector(".horizontal-section");
  const horizontalTrack = document.getElementById("horizontal-track");
  if (!horizontalSection || !horizontalTrack) return;

  const intro = horizontalSection.querySelector(".horizontal-intro");
  const hudFill = document.getElementById("hud-fill");
  const hudCount = document.getElementById("hud-count");
  const duelCards = Array.from(document.querySelectorAll(".duel-card"));
  let horizontalTween = null;
  let hudValues = hudCount ? Array.from(hudCount.querySelectorAll(".hud-value")) : [];

  if (hudCount && duelCards.length && hudValues.length !== duelCards.length) {
    hudCount.innerHTML = duelCards
      .map((card, idx) => {
        const num = card.dataset.num || String(idx + 1).padStart(2, "0");
        return `<span class="hud-value${idx === 0 ? " is-current" : ""}">${num} / ${String(duelCards.length).padStart(2, "0")}</span>`;
      })
      .join("");
    hudValues = Array.from(hudCount.querySelectorAll(".hud-value"));
  }

  const getScrollAmount = () => Math.min(0, -(horizontalTrack.scrollWidth - window.innerWidth));

  const geometry = {
    scrollAmount: 0,
    viewportWidth: window.innerWidth,
    isMobile: window.innerWidth <= 860,
    cards: []
  };

  const measure = () => {
    const vw = window.innerWidth;
    const trackRect = horizontalTrack.getBoundingClientRect();
    geometry.scrollAmount = getScrollAmount();
    geometry.viewportWidth = vw;
    geometry.isMobile = vw <= 860;
    geometry.cards = duelCards.map((card) => {
      const rect = card.getBoundingClientRect();
      return {
        center: rect.left + rect.width / 2 - trackRect.left,
        width: rect.width
      };
    });
    lastActiveIndex = -1;
    lastHudProgress = -1;
  };

  if (intro && !reduceMotion) {
    const introHeading = intro.querySelector("h2");
    const introExtras = intro.querySelectorAll(".eyebrow, p, .intro-cue");

    const introTl = gsap.timeline({
      scrollTrigger: {
        trigger: horizontalSection,
        start: "top 72%",
        once: true
      }
    });

    if (introHeading) {
      introTl.fromTo(
        introHeading,
        { x: -22, y: 10, opacity: 0 },
        { x: 0, y: 0, opacity: 1, duration: 0.82, ease: "power3.out" },
        0
      );
    }

    if (introExtras.length) {
      introTl.fromTo(
        introExtras,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.09, duration: 0.64, ease: "power3.out" },
        0.16
      );
    }
  }

  duelCards.forEach((card) => {
    card.querySelectorAll(".stat-fill").forEach((fill) => {
      const value = Number(fill.dataset.value || 0) / 100;
      gsap.set(fill, { scaleX: reduceMotion ? value : 0 });
    });
  });

  const FAST_SCROLL_VELOCITY = 2200;

  const animateCardStats = (card, fast = false) => {
    if (card.dataset.statsAnimated === "true") return;
    card.dataset.statsAnimated = "true";

    const fills = card.querySelectorAll(".stat-fill");
    const finalScale = (_, target) => Number(target.dataset.value || 0) / 100;

    if (fast || reduceMotion) {
      gsap.set(fills, { scaleX: finalScale });
      return;
    }

    gsap.to(fills, {
      scaleX: finalScale,
      duration: 0.72,
      stagger: 0.08,
      ease: "power3.out",
      overwrite: "auto"
    });
  };

  let lastActiveIndex = -1;
  let lastHudProgress = -1;

  const updateHorizontalHud = () => {
    const trigger = horizontalTween ? horizontalTween.scrollTrigger : null;
    const progress = horizontalTween ? Math.max(0, Math.min(1, horizontalTween.progress())) : 0;

    if (hudFill) {
      const rounded = Math.round(progress * 1000) / 1000;
      if (rounded !== lastHudProgress) {
        lastHudProgress = rounded;
        hudFill.style.transform = `scaleX(${rounded})`;
      }
    }

    if (!duelCards.length || geometry.cards.length !== duelCards.length) return;

    const vw = geometry.viewportWidth;
    const mid = vw / 2;
    const translateX = progress * geometry.scrollAmount;
    const triggerActive = trigger ? trigger.isActive : false;
    const fastScroll = trigger ? Math.abs(trigger.getVelocity()) > FAST_SCROLL_VELOCITY : false;

    let activeIdx = 0;
    let bestDist = Infinity;

    for (let i = 0; i < duelCards.length; i++) {
      const card = duelCards[i];
      const metric = geometry.cards[i];
      const center = metric.center + translateX;
      const dist = Math.abs(center - mid);

      if (dist < bestDist) {
        bestDist = dist;
        activeIdx = i;
      }

      const left = center - metric.width / 2;
      if (triggerActive && left < vw * 0.68) {
        animateCardStats(card, fastScroll);
      }
    }

    if (activeIdx !== lastActiveIndex) {
      lastActiveIndex = activeIdx;
      for (let i = 0; i < duelCards.length; i++) {
        duelCards[i].classList.toggle("is-active", i === activeIdx);
        if (hudValues[i]) hudValues[i].classList.toggle("is-current", i === activeIdx);
      }
    }
  };

  measure();

  horizontalTween = gsap.to(horizontalTrack, {
    x: () => geometry.scrollAmount,
    ease: "none",
    force3D: true,
    onUpdate: updateHorizontalHud,
    scrollTrigger: {
      trigger: horizontalSection,
      pin: true,
      pinSpacing: true,
      scrub: 0.3,
      invalidateOnRefresh: true,
      anticipatePin: 1,
      fastScrollEnd: true,
      refreshPriority: 1,
      end: () => `+=${Math.abs(getScrollAmount())}`,
      onRefresh: () => {
        measure();
        updateHorizontalHud();
      },
      onToggle: updateHorizontalHud
    }
  });


  updateHorizontalHud();
}
