export function initHeroMotion() {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) return { playHeroIntro() {} };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return { playHeroIntro() {} };

  let introTimeline = null;

  const blackSection = document.getElementById("goku-black");
  if (blackSection) {
    const bg = document.getElementById("goku-black-bg");
    const eyebrow = blackSection.querySelector(".eyebrow");
    const chars = blackSection.querySelectorAll(".char");
    const tagline = blackSection.querySelector(".hero-tagline");
    const scrollHint = blackSection.querySelector(".scroll-hint");
    const content = blackSection.querySelector(".hero-content-bottom");

    const intro = gsap.timeline({
      paused: true,
      defaults: { ease: "power4.out" }
    });

    if (bg) {
      intro.fromTo(
        bg,
        { scale: 1.16 },
        { scale: 1.05, duration: 1.35, ease: "power3.out" },
        0
      );
    }

    if (eyebrow) {
      intro.fromTo(
        eyebrow,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.58, ease: "power3.out" },
        0.06
      );
    }

    if (chars.length) {
      intro.fromTo(
        chars,
        { y: 105, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.036,
          duration: 0.74,
          ease: "power4.out",
          clearProps: "transform"
        },
        0.05
      );
    }

    if (tagline) {
      intro.fromTo(
        tagline,
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.62, ease: "power3.out" },
        0.3
      );
    }

    if (scrollHint) {
      intro.fromTo(
        scrollHint,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
        0.42
      );
    }

    intro.progress(0).pause();
    introTimeline = intro;

    if (bg) {
      gsap.to(bg, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: blackSection,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    }

    if (content) {
      gsap.to(content, {
        yPercent: -14,
        opacity: 0.18,
        ease: "none",
        scrollTrigger: {
          trigger: blackSection,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    }

    if (bg && window.matchMedia("(pointer: fine)").matches) {
      const moveX = gsap.quickTo(bg, "x", { duration: 0.9, ease: "power3.out" });
      const moveY = gsap.quickTo(bg, "y", { duration: 0.9, ease: "power3.out" });

      blackSection.addEventListener(
        "mousemove",
        (e) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          moveX(nx * -18);
          moveY(ny * -10);
        },
        { passive: true }
      );

      blackSection.addEventListener("mouseleave", () => {
        moveX(0);
        moveY(0);
      });
    }
  }

  const gokuSection = document.getElementById("goku");
  if (gokuSection) {
    const bioCard = gokuSection.querySelector(".glass-bio-card");
    const bioTags = gokuSection.querySelectorAll(".bio-tags span");
    const marqueeWrapper = gokuSection.querySelector(".dual-marquee-wrapper");
    const marqueeShells = gokuSection.querySelectorAll(".marquee-row-shell");
    const textMarquee = gokuSection.querySelector(".text-marquee");

    if (bioCard) {
      bioCard.dataset.motionHandled = "true";
      const bioTl = gsap.timeline({
        scrollTrigger: {
          trigger: bioCard,
          start: "top 84%",
          once: true
        }
      });

      bioTl.fromTo(
        bioCard,
        { y: 48, opacity: 0, scale: 0.985 },
        { y: 0, opacity: 1, scale: 1, duration: 0.82, ease: "power3.out" },
        0
      );

      if (bioTags.length) {
        bioTl.fromTo(
          bioTags,
          { y: 14, opacity: 0, scale: 0.94 },
          { y: 0, opacity: 1, scale: 1, stagger: 0.08, duration: 0.5, ease: "power2.out" },
          0.24
        );
      }
    }

    if (marqueeWrapper && marqueeShells.length) {
      const galleryTl = gsap.timeline({
        scrollTrigger: {
          trigger: marqueeWrapper,
          start: "top 84%",
          once: true
        }
      });

      marqueeShells.forEach((shell, index) => {
        const fromX = index === 0 ? 32 : -32;
        galleryTl.fromTo(
          shell,
          { opacity: 0, y: 44, x: fromX },
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 1.15,
            ease: "expo.out"
          },
          index * 0.18
        );
      });

      if (textMarquee) {
        galleryTl.fromTo(
          textMarquee,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
          0.12
        );
      }
    }

    gokuSection.classList.add("marquee-paused");
    ScrollTrigger.create({
      trigger: gokuSection,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => {
        gokuSection.classList.toggle("marquee-paused", !self.isActive);
      },
      onRefresh: (self) => {
        gokuSection.classList.toggle("marquee-paused", !self.isActive);
      }
    });
  }

  const gohanSection = document.getElementById("gohan");
  if (gohanSection) {
    const gohanBg = document.getElementById("gohan-bg");
    const eyebrow = gohanSection.querySelector(".eyebrow");
    const chars = gohanSection.querySelectorAll(".char");
    const tagline = gohanSection.querySelector(".hero-tagline");

    if (gohanBg) {
      gsap.fromTo(
        gohanBg,
        { scale: 1.1, yPercent: -8 },
        {
          scale: 1.02,
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: gohanSection,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    }

    const gohanTl = gsap.timeline({
      scrollTrigger: {
        trigger: gohanSection,
        start: "top 65%",
        once: true
      }
    });

    if (eyebrow) {
      gohanTl.fromTo(
        eyebrow,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
        0
      );
    }

    if (chars.length) {
      gohanTl.fromTo(
        chars,
        { y: 110, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.82,
          ease: "power4.out",
          clearProps: "transform"
        },
        0.06
      );
    }

    if (tagline) {
      gohanTl.fromTo(
        tagline,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.68, ease: "power3.out" },
        0.28
      );
    }
  }

  return {
    playHeroIntro() {
      if (introTimeline) introTimeline.play(0);
    }
  };
}
