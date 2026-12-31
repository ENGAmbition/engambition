type DrawFrame = (now: number, seconds: number) => void;

type Loop = {
  drawNow: () => void;
  start: () => void;
  stop: () => void;
};

/** Longer waits, like coming back to the tab, count as this many seconds so nothing leaps. */
const LONGEST_FRAME = 0.05;

function createLoop(drawFrame: DrawFrame): Loop {
  let frame: number | null = null;
  let last = performance.now();

  function draw(now: number) {
    const seconds = Math.min(Math.max(now - last, 0) / 1000, LONGEST_FRAME);

    last = now;
    drawFrame(now, seconds);
  }

  function next(now: number) {
    frame = requestAnimationFrame(next);
    draw(now);
  }

  function start() {
    if (frame === null) {
      frame = requestAnimationFrame(next);
    }
  }

  function stop() {
    if (frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
    }
  }

  return { drawNow: () => draw(performance.now()), start, stop };
}

/**
 * Draws while the stage is on screen and the tab is open. Returns a function that draws right away.
 * Everything stops when the signal says so.
 */
export function runWhileVisible(
  stage: HTMLElement,
  drawFrame: DrawFrame,
  signal: AbortSignal,
): () => void {
  const loop = createLoop(drawFrame);
  let isOnScreen = false;

  function update() {
    if (isOnScreen && !document.hidden) {
      loop.start();
    } else {
      loop.stop();
    }
  }

  const observer = new IntersectionObserver((entries) => {
    isOnScreen = entries.at(-1)?.isIntersecting ?? false;
    update();
  });

  function stopEverything() {
    observer.disconnect();
    loop.stop();
  }

  observer.observe(stage);
  document.addEventListener("visibilitychange", update, { signal });
  signal.addEventListener("abort", stopEverything, { once: true });

  return loop.drawNow;
}
