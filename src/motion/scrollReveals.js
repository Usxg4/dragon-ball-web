/**
 * Revelados y progresos ligados al scroll:
 * contadores, línea de tiempo, parallax flotante de Piccolo, reveal-up,
 * enlace activo de la navbar y botón de retorno.
 */
export function initScrollReveals() {
  const gsap = window.gsap;
  if (!gsap) return;

  // Contadores progresivos
  document.querySelectorAll(".counter-value").forEach((el) => {
    const target = Number(el.dataset.target || 0);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const counter = { val: 0 };

    gsap.to(counter, {
      val: target,
      duration: 1.6,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        once: true
      },
      onUpdate: () => {
        el.textContent = `${prefix}${Math.round(counter.val)}${suffix}`;
      }
    });
  });

  // Progreso de la línea de tiempo vertical
  gsap.fromTo(
    "#timeline-fill",
    { height: "0%" },
    {
      height: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: ".timeline-container",
        start: "top 65%",
        end: "bottom 70%",
        scrub: true
      }
    }
  );

  // Parallax flotante en tarjeta secundaria de Piccolo
  gsap.fromTo(
    "#piccolo-float-wrap",
    { y: 45 },
    {
      y: -35,
      ease: "none",
      scrollTrigger: {
        trigger: "#piccolo",
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    }
  );

  // Revelados generales hacia arriba
  document.querySelectorAll(".reveal-up").forEach((el) => {
    gsap.from(el, {
      y: 45,
      opacity: 0,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 86%",
        once: true
      }
    });
  });

  // Resaltar enlace activo en la navbar según la sección que cruza la línea de lectura.
  // Se incluyen las secciones anidadas en el pin-spacer de GSAP (Duelo).
  // Las secciones sin enlace propio (métricas y crónica) dejan la navbar sin resaltado.
  const navLinks = Array.from(document.querySelectorAll(".floating-nav nav a"));
  const navSections = Array.from(document.querySelectorAll("main section[id]"));

  const updateActiveNav = () => {
    const line = window.innerHeight * 0.45;
    let currentHref = null;

    navSections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= line && rect.bottom > line) currentHref = `#${section.id}`;
    });

    navLinks.forEach((link) => {
      const isActive = currentHref !== null && link.getAttribute("href") === currentHref;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  window.addEventListener("resize", updateActiveNav);
  updateActiveNav();

  // Retorno suave al inicio
  const backToTopBtn = document.getElementById("back-to-top");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  // Recalcular alturas/posiciones cuando terminen de cargar las fuentes
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => window.ScrollTrigger.refresh());
  }
}
