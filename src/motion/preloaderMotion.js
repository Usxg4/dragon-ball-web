export function runPreloader(assetsPromise, options = {}) {
  const gsap = window.gsap;
  const preloader = document.getElementById("preloader");
  const inner = preloader?.querySelector(".preloader-inner");
  const percentEl = document.getElementById("preloader-percent");
  const barEl = document.getElementById("preloader-bar");
  const labelEl = document.getElementById("preloader-label");

  const opts = typeof options === "function" ? { onReveal: options } : options || {};
  const onPrepare = typeof opts.onPrepare === "function" ? opts.onPrepare : null;
  const onReveal = typeof opts.onReveal === "function" ? opts.onReveal : null;

  let finished = false;
  let prepared = false;
  let revealed = false;

  const prepare = () => {
    if (prepared) return;
    prepared = true;
    if (onPrepare) {
      try {
        onPrepare();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const reveal = () => {
    if (revealed) return;
    revealed = true;
    document.body.classList.remove("loading");
    if (onReveal) {
      try {
        onReveal();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const removePreloader = () => {
    if (preloader) {
      preloader.classList.add("is-done");
      if (preloader.parentNode) preloader.remove();
    }
  };

  const finish = () => {
    if (finished) return;
    finished = true;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    prepare();

    if (!preloader) {
      reveal();
      return;
    }

    if (!gsap || reduceMotion) {
      reveal();
      removePreloader();
      return;
    }

    const tl = gsap.timeline({ onComplete: removePreloader });

    if (inner) {
      tl.to(
        inner,
        { y: -26, opacity: 0, duration: 0.26, ease: "power3.in" },
        0
      );
    }

    const curtainAt = inner ? 0.18 : 0;
    tl.add(reveal, curtainAt);
    tl.fromTo(
      preloader,
      { yPercent: 0 },
      { yPercent: -100, duration: 0.68, ease: "power2.inOut" },
      curtainAt
    );
  };

  if (!preloader || !percentEl || !barEl) {
    finish();
    return;
  }

  const MAX_RATE = 84;
  const MAX_DT = 0.035;
  const MIN_MS = 550;
  const SAFETY_MS = 9000;

  const startedAt = performance.now();
  const state = { value: 0, target: 0 };
  let lastPaint = -1;
  let lastLabel = "";

  const updateStatusLabel = (val) => {
    if (!labelEl) return;
    const text =
      val >= 98
        ? "Listo"
        : val >= 55
          ? "Componiendo escenas"
          : "Preparando la experiencia";
    if (text !== lastLabel) {
      lastLabel = text;
      labelEl.textContent = text;
    }
  };

  const paint = (force = false) => {
    const val = state.value >= 99.999 ? 100 : Math.min(99, Math.floor(state.value));
    if (!force && val === lastPaint) return;
    lastPaint = val;
    percentEl.textContent = `${val}%`;
    barEl.style.transform = `scaleX(${(val / 100).toFixed(4)})`;
    updateStatusLabel(val);
  };

  barEl.style.transform = "scaleX(0)";
  paint(true);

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
    const wait = Math.max(0, MIN_MS - (performance.now() - startedAt));
    setTimeout(() => {
      readyToComplete = true;
    }, wait);
  };

  Promise.resolve(assetsPromise).then(markSettled, markSettled);
  safetyTimer = setTimeout(markSettled, SAFETY_MS);

  let last = performance.now();
  const tick = (now) => {
    if (finished) return;
    const rawDt = (now - last) / 1000;
    const dt = Math.min(Math.max(rawDt, 0), MAX_DT);
    last = now;

    let nextTarget;
    if (readyToComplete) {
      nextTarget = 100;
    } else {
      const ratio = getProgress ? Math.max(0, Math.min(1, getProgress())) : 0;
      nextTarget = Math.min(96, ratio * 96);
    }
    if (nextTarget > state.target) state.target = nextTarget;

    const diff = state.target - state.value;
    if (diff > 0) {
      const maxStep = MAX_RATE * dt;
      state.value = Math.min(state.target, state.value + Math.min(diff, maxStep));
    }

    paint();

    if (readyToComplete && state.value >= 99.999) {
      state.value = 100;
      paint(true);
      finish();
      return;
    }

    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
