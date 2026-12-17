/**
 * Preloader 0% → 100% sincronizado con la carga real de assets.
 * Recibe la promesa de assets (con `getProgress()` opcional) y el callback de finalización.
 */
export function runPreloader(assetsPromise, onComplete) {
  const preloader = document.getElementById("preloader");
  const percentEl = document.getElementById("preloader-percent");
  const barEl = document.getElementById("preloader-bar");
  const labelEl = document.getElementById("preloader-label");

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    if (preloader) preloader.classList.add("is-done");
    document.body.classList.remove("loading");
    if (typeof onComplete === "function") onComplete();
    setTimeout(() => {
      if (preloader && preloader.parentNode) preloader.remove();
    }, 900);
  };

  if (!preloader || !percentEl || !barEl) {
    finish();
    return;
  }

  const MIN_MS = 900;
  const SAFETY_MS = 9000;
  const startedAt = performance.now();
  const state = { value: 0, target: 0 };

  const paint = () => {
    const val = Math.min(100, Math.round(state.value));
    percentEl.textContent = `${val}%`;
    barEl.style.width = `${val}%`;
  };
  paint();

  const getProgress =
    assetsPromise && typeof assetsPromise.getProgress === "function"
      ? assetsPromise.getProgress
      : null;

  let settled = false;
  let readyToComplete = false;
  let safetyTimer = null;

  const markSettled = () => {
    if (settled) return;
    settled = true;
    clearTimeout(safetyTimer);
    if (labelEl) labelEl.textContent = "Todo el Ki está listo";
    const wait = Math.max(0, MIN_MS - (performance.now() - startedAt));
    setTimeout(() => {
      readyToComplete = true;
      // Respaldo: si los frames se throttlean (pestaña en segundo plano),
      // cierra igualmente el preloader con el 100% pintado.
      setTimeout(() => {
        if (finished) return;
        state.value = 100;
        paint();
        finish();
      }, 700);
    }, wait);
  };

  // La promesa de assets resuelve cuando todo (imágenes y fuentes) ha terminado.
  Promise.resolve(assetsPromise).then(markSettled, markSettled);

  // Red de seguridad: nunca bloquea la página más de SAFETY_MS.
  safetyTimer = setTimeout(markSettled, SAFETY_MS);

  // Bucle de progreso con suavizado exponencial (independiente de GSAP).
  let last = performance.now();
  const tick = (now) => {
    if (finished) return;
    const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
    last = now;

    if (readyToComplete) {
      state.target = 100;
    } else {
      const ratio = getProgress ? Math.max(0, Math.min(1, getProgress())) : 0.35;
      // Nunca marca 100% hasta que todos los recursos están realmente listos.
      state.target = Math.min(95, ratio * 95);
    }

    // Si la pestaña estuvo oculta y no hubo frames, al volver avanza directo.
    const diff = state.target - state.value;
    if (Math.abs(diff) < 0.1) {
      state.value = state.target;
    } else if (dt === 0) {
      state.value += diff * 0.08;
    } else {
      state.value += diff * (1 - Math.exp(-dt * 6.5));
    }
    paint();

    if (readyToComplete && state.value >= 99.95) {
      state.value = 100;
      paint();
      finish();
      return;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
