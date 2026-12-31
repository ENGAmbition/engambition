import {
  type BufferGeometry,
  CanvasTexture,
  MathUtils,
  Mesh,
  MeshLambertMaterial,
  SRGBColorSpace,
} from "three";
import { COLORS, OPEN_GAP, SLAB } from "@/scene/constants";
import { createPicture, type Draw } from "@/scene/drawings/createPicture";
import { drawCode } from "@/scene/drawings/drawCode";
import { drawDesign } from "@/scene/drawings/drawDesign";
import { drawRelease } from "@/scene/drawings/drawRelease";
import { drawSketch } from "@/scene/drawings/drawSketch";
import { createSlab } from "@/scene/slab";

type LayerLook = {
  color: string;
  draw: Draw;
};

type LayerPlacement = {
  progress: number[];
  open: number;
  seconds: number;
  isStill: boolean;
};

const SPREAD = 0.72;
const BOB = { height: 0.025, speed: 1.1, shift: 1.3 };
const SHARPNESS = 8;

const { smoothstep } = MathUtils;

function createLayer({ color, draw }: LayerLook, slab: BufferGeometry): Mesh {
  const texture = new CanvasTexture(createPicture(color, draw));

  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = SHARPNESS;

  const face = new MeshLambertMaterial({ map: texture });
  const side = new MeshLambertMaterial({ color });
  const layer = new Mesh(slab, [face, side]);

  layer.castShadow = true;
  layer.receiveShadow = true;

  return layer;
}

/** From the bottom of the stack to the top. */
export function createLayers(picture: HTMLImageElement): Mesh[] {
  const slab = createSlab();
  const looks: LayerLook[] = [
    { color: COLORS.white, draw: drawSketch },
    { color: COLORS.grey, draw: drawDesign },
    { color: COLORS.code, draw: drawCode },
    { color: COLORS.white, draw: (context) => drawRelease(context, picture) },
  ];

  return looks.map((look) => createLayer(look, slab));
}

function getBob(index: number, seconds: number): number {
  return Math.sin(seconds * BOB.speed + index * BOB.shift) * BOB.height;
}

/** Stacks the layers and returns how tall the stack is. */
export function placeLayers(layers: Mesh[], placement: LayerPlacement): number {
  const { progress, open, seconds, isStill } = placement;
  let bottom = 0;

  layers.forEach((layer, index) => {
    const isFirst = index === 0;
    const joined = isFirst ? 1 : smoothstep(progress[index] ?? 0, 0.35, 0.95);
    const apart = 1 - joined;
    const bob = isStill ? 0 : getBob(index, seconds) * apart;

    if (!isFirst) {
      bottom += SLAB.depth + SPREAD * apart + open * OPEN_GAP * joined;
    }

    layer.position.z = bottom + bob;
  });

  return bottom + SLAB.depth;
}
