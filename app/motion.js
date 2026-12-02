// Charts draw in once per page visit. Later redraws of the same chart (new data, replay steps) stay still.
// A page re-render inside the draw time replaces the element, so the new one picks up mid-animation.
// Off for reduced motion. The wipe itself is the .chart-reveal rule in theme.css (700 ms).
(function (root) {
  const DRAW_MS = 700, started = new Map();
  root.addEventListener?.('hashchange', () => started.clear());
  root.revealOnce = el => {
    if (!el || root.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const all = root.document ? [...root.document.querySelectorAll('canvas,.lwc-chart')] : [];
    const key = `${root.location?.hash || ''}|${all.indexOf(el)}|${el.id}`, now = root.performance.now(), t0 = started.get(key);
    if (t0 === undefined) started.set(key, now);
    else if (now - t0 > DRAW_MS) return;
    el.classList.remove('chart-reveal');
    void el.offsetWidth; // restart the animation if the element is reused
    el.style.animationDelay = t0 === undefined ? '' : `-${Math.round(now - t0)}ms`;
    el.classList.add('chart-reveal');
  };
})(typeof window !== 'undefined' ? window : globalThis);
