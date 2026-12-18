
export function qs(selector, root = document) {
  return root.querySelector(selector);
}

export function qsa(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

export function applyHeroBackground(el, hero) {
  if (!el || !hero) return;
  const url = `url("${hero.img}")`;
  el.style.backgroundImage = url;
  if (hero.position) el.style.setProperty("--bg-pos", hero.position);
  if (hero.mobilePosition) el.style.setProperty("--bg-pos-mobile", hero.mobilePosition);
  if (el.parentElement) {
    const absoluteUrl = new URL(hero.img, document.baseURI).href;
    el.parentElement.style.setProperty("--hero-image", `url("${absoluteUrl}")`);
    el.parentElement.style.setProperty("--hero-pos", hero.position || "50% 50%");
  }
}

export function shortLabel(text) {
  const first = String(text).split(",")[0].trim();
  return first || String(text);
}

export function splitTitles(root = document) {
  qsa(".split-title", root).forEach((el) => {
    const text = el.textContent.trim();
    el.innerHTML = [...text]
      .map((char) => `<span class="char">${char === " " ? "&nbsp;" : char}</span>`)
      .join("");
  });
}

function settleWithin(promise, timeoutMs) {
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve();
    };
    const timer = setTimeout(finish, timeoutMs);
    Promise.resolve(promise).then(finish, finish);
  });
}

const DECODE_TIMEOUT_MS = 2600;
const MAX_PARALLEL_DECODES = 4;
const decodeQueue = [];
let activeDecodes = 0;

function pumpDecodeQueue() {
  while (activeDecodes < MAX_PARALLEL_DECODES && decodeQueue.length) {
    const job = decodeQueue.shift();
    activeDecodes++;
    const started = Promise.resolve().then(() => job.img.decode());
    settleWithin(started, DECODE_TIMEOUT_MS).finally(() => {
      activeDecodes--;
      job.resolve();
      pumpDecodeQueue();
    });
  }
}

export function decodeImage(img) {
  if (!img || typeof img.decode !== "function") return Promise.resolve();
  return new Promise((resolve) => {
    decodeQueue.push({ img, resolve });
    pumpDecodeQueue();
  });
}

export function waitForImage(img, { decode = true } = {}) {
  return new Promise((resolve) => {
    const afterLoad = () => {
      if (!decode) {
        resolve();
        return;
      }
      decodeImage(img).then(resolve);
    };

    const done = () => {
      img.removeEventListener("load", done);
      img.removeEventListener("error", done);
      if (img.naturalWidth > 0) afterLoad();
      else resolve();
    };

    if (img.complete) {
      if (img.naturalWidth > 0) afterLoad();
      else resolve();
      return;
    }
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
  });
}

export function preloadImage(src) {
  const img = new Image();
  img.decoding = "async";
  const task = waitForImage(img);
  img.src = src;
  return task;
}

export function fontsReady() {
  if (!document.fonts || !document.fonts.ready) return Promise.resolve();
  return settleWithin(document.fonts.ready.catch(() => {}), 3200);
}

export function collectPreloadTasks(heroSources = []) {
  const seen = new Set();
  const tasks = [];

  const addSource = (url, existingImg = null) => {
    if (!url) return;
    let absolute;
    try {
      absolute = new URL(url, document.baseURI).href;
    } catch {
      return;
    }
    if (seen.has(absolute)) return;
    seen.add(absolute);

    let img = existingImg;
    if (!img) {
      img = new Image();
      img.decoding = "async";
      img.src = absolute;
    } else if (img.loading === "lazy") {
      img.loading = "eager";
    }
    tasks.push(waitForImage(img));
  };

  heroSources.forEach((src) => addSource(src, null));
  Array.from(document.images || []).forEach((img) => {
    addSource(img.currentSrc || img.src || img.getAttribute("src"), img);
  });

  tasks.push(fontsReady());
  return tasks;
}

export function trackAssets(tasks) {
  const total = tasks.length;
  let remaining = total;

  const promise = Promise.all(
    tasks.map((task) =>
      Promise.resolve(task)
        .catch(() => {})
        .finally(() => {
          remaining = Math.max(0, remaining - 1);
        })
    )
  ).then(() => undefined);

  promise.getProgress = () => (total === 0 ? 1 : (total - remaining) / total);
  return promise;
}
