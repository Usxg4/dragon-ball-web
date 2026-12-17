/**
 * Movimiento de los heros a pantalla completa:
 * entrada de Goku Black (letra por letra + zoom), parallax de Goku Black,
 * revelado de Gohan y su parallax.
 */
export function initHeroMotion() {
  const gsap = window.gsap;
  if (!gsap) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Entrada dramática del Hero Goku Black (letra por letra + zoom suave)
  if (!reduceMotion) {
    gsap.from("#goku-black .char", {
      y: 120,
      opacity: 0,
      stagger: 0.06,
      duration: 0.95,
      ease: "power4.out"
    });

    gsap.fromTo(
      "#goku-black-bg",
      { scale: 1.15 },
      {
        scale: 1,
        duration: 1.8,
        ease: "power3.out"
      }
    );
  }

  // Parallax sutil al hacer scroll en el Hero Goku Black
  gsap.to("#goku-black-bg", {
    yPercent: 14,
    ease: "none",
    scrollTrigger: {
      trigger: "#goku-black",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  // Revelado letra por letra del título GOHAN + parallax
  gsap.from("#gohan .char", {
    y: 120,
    opacity: 0,
    stagger: 0.07,
    duration: 0.9,
    ease: "power4.out",
    scrollTrigger: {
      trigger: "#gohan",
      start: "top 65%",
      once: true
    }
  });

  gsap.to("#gohan-bg", {
    yPercent: 15,
    ease: "none",
    scrollTrigger: {
      trigger: "#gohan",
      start: "top bottom",
      end: "bottom top",
      scrub: true
    }
  });
}
