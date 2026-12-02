/**
 * Motion that carries information — nothing decorative:
 *  - [data-count]      numbers count up once when they scroll into view
 *  - [data-timeline]   an accent line fills as you scroll through it; the entry in the
 *                      middle of the screen gets `.is-current`
 * Everything respects prefers-reduced-motion.
 */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── Count-up numbers ──────────────────────────────────── */
const counters = document.querySelectorAll<HTMLElement>("[data-count]");
if (counters.length && !reduceMotion && "IntersectionObserver" in window) {
  const run = (el: HTMLElement) => {
    const target = Number(el.dataset.count);
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        run(entry.target as HTMLElement);
      }
    },
    { threshold: 0.6 },
  );
  counters.forEach((el) => {
    el.textContent = "0";
    io.observe(el);
  });
}

/* ── Scroll-linked timeline ────────────────────────────── */
document.querySelectorAll<HTMLElement>("[data-timeline]").forEach((timeline) => {
  const entries = Array.from(timeline.querySelectorAll<HTMLElement>("[data-timeline-entry]"));
  let queued = false;

  const update = () => {
    queued = false;
    if (!entries.length) return;
    const first = entries[0];
    const last = entries[entries.length - 1];
    // centre of each entry's dot (the ::before marker), relative to the timeline
    const dotTop = parseFloat(getComputedStyle(first, "::before").top) || 0;
    const dotY = dotTop + 4.5;
    const railStart = first.offsetTop + dotY;
    const railLength = Math.max(0, last.offsetTop + dotY - railStart);
    timeline.style.setProperty("--rail-start", `${railStart}px`);
    timeline.style.setProperty("--rail-length", `${railLength}px`);

    const focus = window.innerHeight * 0.55;
    const top = timeline.getBoundingClientRect().top;
    const progress = railLength ? Math.min(1, Math.max(0, (focus - (top + railStart)) / railLength)) : 0;
    timeline.style.setProperty("--progress", progress.toFixed(4));

    let currentIndex = -1;
    entries.forEach((entry, i) => {
      if (top + entry.offsetTop + dotY <= focus) currentIndex = i;
    });
    entries.forEach((entry, i) => {
      entry.classList.toggle("is-current", i === currentIndex);
      entry.classList.toggle("is-passed", i < currentIndex);
    });
  };

  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  update();
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  // "show more" changes entry heights → re-measure the rail
  timeline.addEventListener("toggle", queue, true);
});
