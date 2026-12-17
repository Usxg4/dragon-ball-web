/**
 * Cursor de energía Ki.
 * Mismo efecto y comportamiento que el script original (canvas + punto brillante + estela).
 */
export function initKiCursor() {
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  if (!isFinePointer) return;

  const canvas = document.getElementById("ki-canvas");
  const dot = document.getElementById("ki-dot");
  if (!canvas || !dot) return;

  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const mouse = { x: width / 2, y: height / 2, active: false };
  const trail = [];
  const MAX_POINTS = 26;

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (!mouse.active) {
      mouse.active = true;
      dot.style.opacity = "1";
    }
    dot.style.left = `${mouse.x}px`;
    dot.style.top = `${mouse.y}px`;

    trail.push({ x: mouse.x, y: mouse.y, life: 1 });
    if (trail.length > MAX_POINTS) trail.shift();
  });

  document.addEventListener("mouseleave", () => {
    dot.style.opacity = "0";
  });

  // Crece suavemente al pasar sobre botones, links o tarjetas
  document.addEventListener("mouseover", (e) => {
    if (e.target.closest("a, button, .gallery-thumb, .trio-card")) {
      dot.classList.add("is-hover");
    }
  });

  document.addEventListener("mouseout", (e) => {
    if (e.target.closest("a, button, .gallery-thumb, .trio-card")) {
      dot.classList.remove("is-hover");
    }
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < trail.length; i++) {
      trail[i].life -= 0.045;
    }
    while (trail.length > 0 && trail[0].life <= 0) {
      trail.shift();
    }

    if (trail.length > 1) {
      for (let i = 1; i < trail.length; i++) {
        const p0 = trail[i - 1];
        const p1 = trail[i];
        const ratio = i / trail.length;

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.strokeStyle = `rgba(255, 180, 50, ${ratio * p1.life * 0.85})`;
        ctx.lineWidth = ratio * 5.5;
        ctx.lineCap = "round";
        ctx.shadowColor = "#ff7a18";
        ctx.shadowBlur = 14;
        ctx.stroke();
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}
