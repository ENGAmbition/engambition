import { MathUtils } from "three";
import { COLORS } from "@/scene/constants";

type Point = [x: number, y: number];

const PIECES_PER_LINE = 12;
const WOBBLE = 4;

const { lerp } = MathUtils;

/** Goes from one point to the next, wobbling a bit like someone drew it. */
function sketchTo(
  context: CanvasRenderingContext2D,
  [fromX, fromY]: Point,
  [x, y]: Point,
  shift: number,
) {
  for (let piece = 1; piece <= PIECES_PER_LINE; piece++) {
    const along = piece / PIECES_PER_LINE;
    const wobble = Math.sin(along * 7 + shift) * WOBBLE;

    context.lineTo(lerp(fromX, x, along) + wobble, lerp(fromY, y, along) + wobble * 0.7);
  }
}

function sketchLine(context: CanvasRenderingContext2D, [start, ...rest]: [Point, ...Point[]]) {
  let from = start;

  context.beginPath();
  context.moveTo(...start);
  rest.forEach((point, index) => {
    const shift = (index + 1) * 2 + point[0];

    sketchTo(context, from, point, shift);
    from = point;
  });
  context.stroke();
}

function sketchBox(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
) {
  sketchLine(context, [
    [x, y],
    [x + width, y + 4],
    [x + width - 3, y + height],
    [x + 2, y + height - 4],
    [x - 2, y - 10],
  ]);
}

function sketchLink(context: CanvasRenderingContext2D, x: number, width: number) {
  sketchLine(context, [
    [x, 110],
    [x + width, 110],
  ]);
}

function sketchHeader(context: CanvasRenderingContext2D) {
  sketchBox(context, 80, 70, 210, 80);
  sketchLink(context, 960, 120);
  sketchLink(context, 1120, 100);
  sketchBox(context, 1260, 72, 110, 74);
}

/** A crossed out box is how a picture is usually sketched. */
function sketchPicture(context: CanvasRenderingContext2D) {
  sketchBox(context, 80, 220, 1290, 340);
  sketchLine(context, [
    [80, 220],
    [1370, 560],
  ]);
  sketchLine(context, [
    [1370, 220],
    [80, 560],
  ]);
}

function sketchText(context: CanvasRenderingContext2D) {
  sketchLine(context, [
    [80, 650],
    [720, 646],
  ]);
  sketchLine(context, [
    [80, 700],
    [560, 702],
  ]);
}

function sketchButtonWithArrow(context: CanvasRenderingContext2D) {
  sketchBox(context, 80, 760, 260, 84);
  sketchLine(context, [
    [640, 800],
    [380, 802],
    [420, 772],
  ]);
  sketchLine(context, [
    [380, 802],
    [424, 834],
  ]);
}

export function drawSketch(context: CanvasRenderingContext2D) {
  context.strokeStyle = COLORS.black;
  context.lineWidth = 12;
  context.lineCap = "round";
  context.lineJoin = "round";
  sketchHeader(context);
  sketchPicture(context);
  sketchText(context);
  context.strokeStyle = COLORS.orange;
  sketchButtonWithArrow(context);
}
