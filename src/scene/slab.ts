import { ExtrudeGeometry, Shape } from "three";
import { SLAB } from "@/scene/constants";

const CORNER_PIECES = 10;

function createSlabShape(): Shape {
  const { width, height, corner } = SLAB;
  const left = -width / 2;
  const right = width / 2;
  const bottom = -height / 2;
  const top = height / 2;
  const shape = new Shape();

  shape.moveTo(left + corner, bottom);
  shape.lineTo(right - corner, bottom);
  shape.quadraticCurveTo(right, bottom, right, bottom + corner);
  shape.lineTo(right, top - corner);
  shape.quadraticCurveTo(right, top, right - corner, top);
  shape.lineTo(left + corner, top);
  shape.quadraticCurveTo(left, top, left, top - corner);
  shape.lineTo(left, bottom + corner);
  shape.quadraticCurveTo(left, bottom, left + corner, bottom);

  return shape;
}

/** The picture goes edge to edge, so it's placed from where each point is on the slab. */
function stretchPicture(geometry: ExtrudeGeometry) {
  const position = geometry.getAttribute("position");
  const uv = geometry.getAttribute("uv");

  for (let index = 0; index < position.count; index++) {
    const across = position.getX(index) / SLAB.width + 0.5;
    const up = position.getY(index) / SLAB.height + 0.5;

    uv.setXY(index, across, up);
  }
}

/** A flat box with round corners. */
export function createSlab(): ExtrudeGeometry {
  const geometry = new ExtrudeGeometry(createSlabShape(), {
    depth: SLAB.depth,
    bevelEnabled: false,
    curveSegments: CORNER_PIECES,
  });

  stretchPicture(geometry);

  return geometry;
}
