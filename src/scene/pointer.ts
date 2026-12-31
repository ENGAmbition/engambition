type Drag = {
  startX: number;
  startTurn: number;
};

/** What the pointer is doing to the app, already smoothed out. */
export type Motion = {
  turn: number;
  tilt: number;
  open: number;
};

type Pointer = {
  motion: Motion;
  ease: (seconds: number) => void;
};

const TURN_PER_PIXEL = 0.006;
const LARGEST_TILT = 0.22;
const FOLLOW_SPEED = 7;
const RETURN_SPEED = 0.9;
const MAIN_BUTTON = 0;

function isMouse(event: PointerEvent): boolean {
  return event.pointerType === "mouse";
}

/** Drag to turn the app, hover to open it up. Stops listening when the signal says so. */
export function watchPointer(stage: HTMLElement, signal: AbortSignal): Pointer {
  const motion: Motion = { turn: 0, tilt: 0, open: 0 };
  const wanted: Motion = { turn: 0, tilt: 0, open: 0 };
  let drag: Drag | null = null;

  function startDrag(event: PointerEvent) {
    if (event.button !== MAIN_BUTTON) {
      return;
    }

    drag = { startX: event.clientX, startTurn: wanted.turn };
    wanted.open = 1;
    stage.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent) {
    if (drag) {
      wanted.turn = drag.startTurn + (event.clientX - drag.startX) * TURN_PER_PIXEL;
    }

    if (isMouse(event)) {
      wanted.open = 1;
      wanted.tilt = (event.clientY / innerHeight - 0.5) * LARGEST_TILT;
    }
  }

  function endDrag(event: PointerEvent) {
    drag = null;
    wanted.open = isMouse(event) ? 1 : 0;
  }

  function leave() {
    wanted.open = 0;
    wanted.tilt = 0;
  }

  function ease(seconds: number) {
    const amount = 1 - Math.exp(-seconds * FOLLOW_SPEED);

    if (!drag) {
      wanted.turn *= Math.exp(-seconds * RETURN_SPEED);
    }

    motion.turn += (wanted.turn - motion.turn) * amount;
    motion.tilt += (wanted.tilt - motion.tilt) * amount;
    motion.open += (wanted.open - motion.open) * amount;
  }

  stage.addEventListener("pointerdown", startDrag, { signal });
  stage.addEventListener("pointermove", move, { signal });
  stage.addEventListener("pointerup", endDrag, { signal });
  stage.addEventListener("pointercancel", endDrag, { signal });
  stage.addEventListener("pointerleave", leave, { signal });

  return { motion, ease };
}
