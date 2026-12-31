import { type Group, MathUtils } from "three";
import type { Room } from "@/scene/camera";
import { SLAB } from "@/scene/constants";
import type { Motion } from "@/scene/pointer";

type AppPlacement = {
  room: Room;
  isPhone: boolean;
  /** How far the first step is, from 0 to 1. */
  firstStep: number;
  finish: number;
  stackHeight: number;
  motion: Motion;
};

type Sizes = {
  hero: number;
  laying: number;
  facing: number;
};

const LAYING = { x: -0.98, z: 0.62 };
const FACING = { x: -0.2, z: 0.06 };
const FACING_TURN = 0.6;

const { lerp, smoothstep } = MathUtils;

/** The largest the app can be in each pose without leaving the screen. */
function getSizes({ width, height }: Room, isPhone: boolean): Sizes {
  const layingShare = isPhone ? 0.78 : 0.86;

  return {
    // Narrow stages get a smaller app so the bolts stay clear of the links at the top
    hero: Math.min(width / 8.1, (height * 0.54) / 4.6),
    laying: Math.min(width / 3.95, (height * layingShare) / 4.9),
    facing: Math.min((width * 0.8) / SLAB.width, (height * 0.8) / SLAB.height),
  };
}

function getLift(room: Room, isPhone: boolean, away: number, facing: number): number {
  if (isPhone) {
    return lerp(room.height * -0.06, 0, facing);
  }

  return lerp(room.height * 0.15, 0, away);
}

/** Moves the app from the hero to the steps, then turns it around to face you. */
export function placeApp(app: Group, placement: AppPlacement) {
  const { room, isPhone, firstStep, finish, stackHeight, motion } = placement;
  const facing = smoothstep(finish, 0.35, 1);
  const away = isPhone ? 1 : smoothstep(firstStep, 0, 1);
  const sizes = getSizes(room, isPhone);
  const scale = lerp(lerp(sizes.hero, sizes.laying, away), sizes.facing, facing);

  app.rotation.set(
    lerp(LAYING.x, FACING.x, facing) + motion.tilt,
    0,
    lerp(LAYING.z, FACING.z, facing) + motion.turn * (1 - facing),
  );
  app.scale.setScalar(scale);
  // Turning it around its middle keeps it in the middle
  app.position.set(0, 0, -stackHeight / 2);
  app.position.applyEuler(app.rotation).multiplyScalar(scale);
  app.position.y += getLift(room, isPhone, away, facing);
  app.rotation.y += motion.turn * facing * FACING_TURN;
}
