import { PICTURE } from "@/scene/constants";

/** The frame around the picture leaves room for the bolts. */
const FRAME = { x: 84, y: 52 };

export function drawRelease(context: CanvasRenderingContext2D, picture: HTMLImageElement) {
  const width = PICTURE.width - FRAME.x * 2;
  const height = PICTURE.height - FRAME.y * 2;

  context.drawImage(picture, FRAME.x, FRAME.y, width, height);
}
