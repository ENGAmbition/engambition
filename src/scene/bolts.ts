import {
  CylinderGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshStandardMaterial,
  type Texture,
} from "three";
import { COLORS, OPEN_GAP, SLAB } from "@/scene/constants";

type BoltPlacement = {
  stackHeight: number;
  finish: number;
  open: number;
};

type Cylinder = {
  radius: number;
  height: number;
  sides: number;
};

const HEAD: Cylinder = { radius: 0.095, height: 0.08, sides: 6 };
const SHAFT: Cylinder = { radius: 0.038, height: 0.52, sides: 16 };
const SHAFT_DROP = -0.3;
const INSET = 0.13;
const RISE = 0.5;
const HEAD_GAP = 0.04;
const TURNS = 14;
const SIDES = [-1, 1];

const { smoothstep } = MathUtils;

function createCylinder({ radius, height, sides }: Cylinder): CylinderGeometry {
  return new CylinderGeometry(radius, radius, height, sides);
}

/** A bolt that's lying on its back, so its head points up from the layers. */
function createFirstBolt(reflections: Texture): Group {
  const bolt = new Group();
  const material = new MeshStandardMaterial({
    color: COLORS.black,
    roughness: 0.35,
    metalness: 0.4,
    envMap: reflections,
  });
  const head = new Mesh(createCylinder(HEAD), material);
  const shaft = new Mesh(createCylinder(SHAFT), material);

  head.castShadow = true;
  shaft.castShadow = true;
  shaft.position.y = SHAFT_DROP;
  bolt.add(head, shaft);
  bolt.rotation.x = Math.PI / 2;

  return bolt;
}

/** One bolt for each corner. */
export function createBolts(reflections: Texture): Group[] {
  const firstBolt = createFirstBolt(reflections);
  const x = SLAB.width / 2 - INSET;
  const y = SLAB.height / 2 - INSET;

  return SIDES.flatMap((sideX) =>
    SIDES.map((sideY) => {
      const bolt = firstBolt.clone();

      bolt.position.set(sideX * x, sideY * y, 0);

      return bolt;
    }),
  );
}

/** Screws the bolts into the top of the stack once the last step is in place. */
export function placeBolts(bolts: Group[], { stackHeight, finish, open }: BoltPlacement) {
  const screwed = smoothstep(finish, 0, 0.6);
  const rise = (1 - screwed) * RISE + open * OPEN_GAP * screwed;

  bolts.forEach((bolt) => {
    bolt.position.z = stackHeight + HEAD_GAP + rise;
    bolt.rotation.y = rise * TURNS;
  });
}
