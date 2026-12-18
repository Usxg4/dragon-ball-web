export function initScrollReveals() {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const quote = document.querySelector(".epic-quote");
  if (quote && !reduceMotion) {
    quote.dataset.motionHandled = "true";
    gsap.fromTo(
      quote,
      { y: 34, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: quote,
          start: "top 84%",
          once: true
        }
      }
    );
  }

  document.querySelectorAll(".counter-item").forEach((item, idx) => {
    item.dataset.motionHandled = "true";
    if (reduceMotion) return;

    gsap.fromTo(
      item,
      { y: 38, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.78,
        delay: idx * 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 86%",
          once: true
        }
      }
    );
  });

  const timelineFill = document.getElementById("timeline-fill");
  const timelineContainer = document.querySelector(".timeline-container");

  if (timelineFill && timelineContainer) {
    gsap.fromTo(
      timelineFill,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: timelineContainer,
          start: "top 65%",
          end: "bottom 70%",
          scrub: true
        }
      }
    );
  }

  document.querySelectorAll(".timeline-item").forEach((item) => {
    item.dataset.motionHandled = "true";
    const dot = item.querySelector(".timeline-dot");

    if (dot) {
      ScrollTrigger.create({
        trigger: item,
        start: "top 65%",
        onEnter: () => dot.classList.add("is-active"),
        onLeaveBack: () => dot.classList.remove("is-active")
      });
    }

    if (reduceMotion) return;

    const media = item.querySelector(".timeline-media");
    const img = media?.querySelector("img");
    const text = item.querySelector(".timeline-text");
    const isReversed = item.classList.contains("is-reversed");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: item,
        start: "top 82%",
        once: true
      }
    });

    if (media) {
      tl.fromTo(
        media,
        { y: 26, opacity: 0, scale: 0.985 },
        { y: 0, opacity: 1, scale: 1, duration: 0.86, ease: "power3.out" },
        0
      );
    }

    if (img) {
      tl.fromTo(img, { scale: 1.1 }, { scale: 1, duration: 1.05, ease: "power3.out" }, 0);
    }

    if (text) {
      tl.fromTo(
        text,
        { x: isReversed ? -32 : 32, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        0.1
      );
    }
  });

  const piccoloSection = document.getElementById("piccolo");
  if (piccoloSection && !reduceMotion) {
    const mainCard = piccoloSection.querySelector(".piccolo-main-card");
    const mainImg = document.getElementById("piccolo-main-img");
    const floatWrap = document.getElementById("piccolo-float-wrap");
    const info = piccoloSection.querySelector(".piccolo-info");
    const trioCards = piccoloSection.querySelectorAll(".trio-card");

    if (mainCard) {
      mainCard.dataset.motionHandled = "true";
      gsap.fromTo(
        mainCard,
        { y: 46, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: mainCard,
            start: "top 84%",
            once: true
          }
        }
      );

      if (mainImg) {
        gsap.fromTo(
          mainImg,
          { scale: 1.1 },
          {
            scale: 1,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: mainCard,
              start: "top 84%",
              once: true
            }
          }
        );
      }
    }

    if (floatWrap) {
      gsap.fromTo(
        floatWrap,
        { y: 52 },
        {
          y: -42,
          ease: "none",
          scrollTrigger: {
            trigger: piccoloSection,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    }

    if (info) {
      info.dataset.motionHandled = "true";
      const subtitle = info.querySelector(".ghost-subtitle");
      const heading = info.querySelector("h2");
      const paragraph = info.querySelector("p");
      const pills = info.querySelectorAll(".pill-tags span");

      const infoTl = gsap.timeline({
        scrollTrigger: {
          trigger: info,
          start: "top 82%",
          once: true
        }
      });

      if (subtitle) {
        infoTl.fromTo(subtitle, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, 0);
      }
      if (heading) {
        infoTl.fromTo(heading, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, ease: "power3.out" }, 0.06);
      }
      if (paragraph) {
        infoTl.fromTo(paragraph, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, 0.14);
      }
      if (pills.length) {
        infoTl.fromTo(
          pills,
          { y: 14, opacity: 0, scale: 0.94 },
          { y: 0, opacity: 1, scale: 1, stagger: 0.08, duration: 0.5, ease: "power2.out" },
          0.24
        );
      }
    }

    if (trioCards.length) {
      trioCards.forEach((c) => {
        c.dataset.motionHandled = "true";
      });

      gsap.fromTo(
        trioCards,
        { y: 48, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.12,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: trioCards[0],
            start: "top 86%",
            once: true
          }
        }
      );
    }
  }

  const finalSection = document.getElementById("final");
  if (finalSection && !reduceMotion) {
    const watermark = finalSection.querySelector(".final-watermark");
    const glow = finalSection.querySelector(".final-glow");
    const center = finalSection.querySelector(".final-center");

    if (watermark) {
      gsap.set(watermark, { xPercent: -50, yPercent: -50 });
      gsap.fromTo(
        watermark,
        { scale: 0.9, yPercent: -48 },
        {
          scale: 1.06,
          yPercent: -52,
          ease: "none",
          scrollTrigger: {
            trigger: finalSection,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    }

    if (glow) {
      gsap.set(glow, { xPercent: -50, yPercent: -54 });
      const glowTween = gsap.to(glow, {
        scale: 1.1,
        opacity: 0.85,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        paused: true
      });
      ScrollTrigger.create({
        trigger: finalSection,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          if (self.isActive) glowTween.play();
          else glowTween.pause();
        },
        onRefresh: (self) => {
          if (self.isActive) glowTween.play();
          else glowTween.pause();
        }
      });
    }

    if (center) {
      center.dataset.motionHandled = "true";
      const eyebrow = center.querySelector(".eyebrow");
      const words = center.querySelectorAll(".final-question > span");
      const cta = center.querySelector(".cta-pill");

      const finalTl = gsap.timeline({
        scrollTrigger: {
          trigger: center,
          start: "top 80%",
          once: true
        }
      });

      if (eyebrow) {
        finalTl.fromTo(eyebrow, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 0);
      }
      if (words.length) {
        finalTl.fromTo(
          words,
          { y: 40, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.12,
            duration: 0.82,
            ease: "power3.out"
          },
          0.08
        );
      }
      if (cta) {
        finalTl.fromTo(cta, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.66, ease: "power3.out" }, 0.4);
      }
    }
  }

  if (!reduceMotion) {
    document.querySelectorAll(".reveal-up").forEach((el) => {
      if (el.dataset.motionHandled === "true") return;
      gsap.from(el, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true
        }
      });
    });
  }

  const navLinks = Array.from(document.querySelectorAll(".floating-nav nav a"));
  const navSections = Array.from(document.querySelectorAll("main section[id]"));
  let navRanges = [];

  const rebuildNavRanges = () => {
    const triggers = ScrollTrigger.getAll();
    navRanges = navSections
      .map((section) => {
        const pinned = triggers.find((t) => t.trigger === section && t.pin);
        if (pinned) {
          return { href: `#${section.id}`, start: pinned.start, end: pinned.end };
        }
        const rect = section.getBoundingClientRect();
        const start = rect.top + window.scrollY;
        return { href: `#${section.id}`, start, end: start + section.offsetHeight };
      })
      .sort((a, b) => a.start - b.start);
  };

  const setActiveLink = (href) => {
    navLinks.forEach((link) => {
      const isActive = href !== null && link.getAttribute("href") === href;
      if (link.classList.contains("active") !== isActive) link.classList.toggle("active", isActive);
      if (isActive) {
        if (link.getAttribute("aria-current") !== "true") link.setAttribute("aria-current", "true");
      } else if (link.hasAttribute("aria-current")) {
        link.removeAttribute("aria-current");
      }
    });
  };

  const updateActiveNav = () => {
    if (!navRanges.length) return;
    const line = window.scrollY + window.innerHeight * 0.45;
    let currentHref = null;
    for (let i = 0; i < navRanges.length; i++) {
      const range = navRanges[i];
      if (line >= range.start && line < range.end) {
        currentHref = range.href;
        break;
      }
    }
    setActiveLink(currentHref);
  };

  ScrollTrigger.addEventListener("refresh", rebuildNavRanges);
  window.addEventListener("scroll", updateActiveNav, { passive: true });
  window.addEventListener("resize", updateActiveNav, { passive: true });
  rebuildNavRanges();
  updateActiveNav();

  let autoScrollTween = null;

  const cancelAutoScroll = () => {
    if (autoScrollTween) {
      autoScrollTween.kill();
      autoScrollTween = null;
    }
  };

  window.addEventListener("wheel", cancelAutoScroll, { passive: true });
  window.addEventListener("touchstart", cancelAutoScroll, { passive: true });

  const smoothScrollTo = (targetY, duration = 1.05) => {
    cancelAutoScroll();
    const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const endY = Math.max(0, Math.min(maxY, targetY));
    if (reduceMotion) {
      window.scrollTo(0, endY);
      return;
    }
    const proxy = { y: window.scrollY };
    autoScrollTween = gsap.to(proxy, {
      y: endY,
      duration,
      ease: "power3.inOut",
      onUpdate: () => window.scrollTo(0, proxy.y),
      onComplete: () => {
        autoScrollTween = null;
      }
    });
  };

  const getAnchorTargetY = (target) => {
    const pinned = ScrollTrigger.getAll().find((t) => t.trigger === target && t.pin);
    if (pinned) return pinned.start;
    if (target.id === "goku-black") return 0;
    const rect = target.getBoundingClientRect();
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    return rect.top + window.scrollY - margin;
  };

  document.addEventListener("click", (e) => {
    const link = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const targetY = getAnchorTargetY(target);
    smoothScrollTo(targetY, 1.0);
  });

  const backToTopBtn = document.getElementById("back-to-top");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      smoothScrollTo(0, 1.2);
    });
  }

  let resizeTimer = null;
  window.addEventListener(
    "resize",
    () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        rebuildNavRanges();
        ScrollTrigger.refresh();
        updateActiveNav();
      }, 180);
    },
    { passive: true }
  );

  if (document.fonts && document.fonts.status !== "loaded" && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
}
