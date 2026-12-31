import { PICTURE } from "@/scene/constants";

export type Draw = (context: CanvasRenderingContext2D) => void;

/** Draws on a new canvas that has a plain background. */
export function createPicture(background: string, draw: Draw): HTMLCanvasElement {
  const picture = document.createElement("canvas");
  const context = picture.getContext("2d");

  if (!context) {
    throw new Error("This browser can't draw on a canvas.");
  }

  picture.width = PICTURE.width;
  picture.height = PICTURE.height;
  context.fillStyle = background;
  context.fillRect(0, 0, PICTURE.width, PICTURE.height);
  draw(context);

  return picture;
}
