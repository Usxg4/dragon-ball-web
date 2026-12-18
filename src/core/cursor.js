export function initKiCursor() {
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  if (!isFinePointer) return;

  const canvas = document.getElementById("ki-canvas");
  const dot = document.getElementById("ki-dot");
  if (!canvas || !dot) return;

  const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
  if (!ctx) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MAX_POINTS = 26;
  const LIFE_DECAY = 0.045;
  const HOVER_SELECTOR = "a, button, .gallery-thumb, .trio-card";

  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = 1;
  let rafId = 0;
  let prevDirty = null;
  let pointerX = null;
  let pointerY = null;
  let pointerDirty = false;
  let lastWheelAt = -Infinity;
  const trail = [];

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    prevDirty = null;
    trail.length = 0;
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  const glowSprite = (() => {
    const sprite = document.createElement("canvas");
    sprite.width = 64;
    sprite.height = 64;
    const g = sprite.getContext("2d");
    if (!g) return sprite;
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255, 214, 130, 0.85)");
    grad.addColorStop(0.28, "rgba(255, 150, 40, 0.55)");
    grad.addColorStop(0.62, "rgba(255, 122, 24, 0.2)");
    grad.addColorStop(1, "rgba(255, 122, 24, 0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    return sprite;
  })();

  const moveDot = (x, y) => {
    dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
  };

  const requestFrame = () => {
    if (!rafId) rafId = requestAnimationFrame(frame);
  };

  window.addEventListener(
    "mousemove",
    (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      pointerDirty = true;
      if (dot.style.opacity !== "1") dot.style.opacity = "1";
      requestFrame();
    },
    { passive: true }
  );

  window.addEventListener(
    "wheel",
    () => {
      lastWheelAt = performance.now();
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    dot.style.opacity = "0";
  });

  document.addEventListener(
    "mouseover",
    (e) => {
      const target = e.target;
      if (target && target.closest && target.closest(HOVER_SELECTOR)) {
        dot.classList.add("is-hover");
      }
    },
    { passive: true }
  );

  document.addEventListener(
    "mouseout",
    (e) => {
      const target = e.target;
      if (target && target.closest && target.closest(HOVER_SELECTOR)) {
        dot.classList.remove("is-hover");
      }
    },
    { passive: true }
  );

  function frame() {
    rafId = 0;

    if (pointerDirty && pointerX !== null) {
      pointerDirty = false;
      moveDot(pointerX, pointerY);
      if (reduceMotion) return;
      const previous = trail[trail.length - 1];
      if (previous) {
        const dx = pointerX - previous.x;
        const dy = pointerY - previous.y;
        if (dx * dx + dy * dy > 90 * 90) trail.length = 0;
      }
      trail.push({ x: pointerX, y: pointerY, life: 1 });
      if (trail.length > MAX_POINTS) trail.shift();
    }

    if (prevDirty) {
      ctx.clearRect(prevDirty.x, prevDirty.y, prevDirty.w, prevDirty.h);
      prevDirty = null;
    }

    for (let i = 0; i < trail.length; i++) trail[i].life -= LIFE_DECAY;
    while (trail.length > 0 && trail[0].life <= 0) trail.shift();

    const fastScroll = performance.now() - lastWheelAt < 140;
    const activeLimit = fastScroll ? 8 : MAX_POINTS;
    while (trail.length > activeLimit) trail.shift();

    if (trail.length === 0) return;
    if (trail.length === 1) {
      requestFrame();
      return;
    }

    let minX = trail[0].x;
    let minY = trail[0].y;
    let maxX = trail[0].x;
    let maxY = trail[0].y;
    for (let i = 1; i < trail.length; i++) {
      const p = trail[i];
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }

    if (!fastScroll) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 1; i < trail.length; i++) {
        const p = trail[i];
        const ratio = i / trail.length;
        const alpha = Math.max(0, Math.min(1, ratio * p.life * 0.85));
        const radius = (10 + ratio * 8) * Math.max(0.2, p.life);
        if (alpha > 0.01) {
          ctx.globalAlpha = alpha;
          ctx.drawImage(glowSprite, p.x - radius, p.y - radius, radius * 2, radius * 2);
        }
      }
      ctx.restore();
    }

    ctx.lineCap = "round";
    for (let i = 1; i < trail.length; i++) {
      const p0 = trail[i - 1];
      const p1 = trail[i];
      const ratio = i / trail.length;
      const alpha = Math.max(0, Math.min(1, ratio * p1.life * 0.85));
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.strokeStyle = `rgba(255, 190, 70, ${alpha})`;
      ctx.lineWidth = ratio * 5.5;
      ctx.stroke();
    }

    const pad = 30;
    prevDirty = {
      x: minX - pad,
      y: minY - pad,
      w: maxX - minX + pad * 2,
      h: maxY - minY + pad * 2
    };

    requestFrame();
  }
}
