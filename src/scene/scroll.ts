import { MathUtils } from "three";
import { PHONE_QUERY } from "@/scene/constants";

export type View = {
  isPhone: boolean;
  /** How tall the screen is. */
  height: number;
  /** Where a step sits once you've scrolled to it. On phones the app covers the top half. */
  rest: number;
};

/** How much of a screen the bolts and the last turn take. */
const FINISH_LENGTH = 0.4;

const { clamp } = MathUtils;

/**
 * Measured from the stage and not from the window, because the window changes size when a phone's
 * address bar hides and that would make the app jump.
 */
export function getView(stage: HTMLElement): View {
  const isPhone = matchMedia(PHONE_QUERY).matches;
  const stageHeight = stage.clientHeight;

  if (isPhone) {
    return { isPhone, height: stageHeight * 2, rest: stageHeight };
  }

  return { isPhone, height: stageHeight, rest: 0 };
}

function getTop(element: Element): number {
  return element.getBoundingClientRect().top;
}

/** How far along each step is: 0 when it shows up at the bottom, 1 once it's in place. */
export function getProgress(steps: Element[], { height, rest }: View): number[] {
  return steps.map((step) => clamp((height - getTop(step)) / (height - rest), 0, 1));
}

/** Goes from 0 to 1 while the last step is on screen. */
export function getFinish(steps: Element[], { height, rest }: View): number {
  const lastStep = steps.at(-1);

  if (!lastStep) {
    return 0;
  }

  return clamp((rest - getTop(lastStep)) / (height * FINISH_LENGTH), 0, 1);
}
