import { COLORS } from "@/scene/constants";

type Block = {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
};

const LARGEST_CORNER = 18;
const COLUMN_COUNT = 8;
const COLUMN_STEP = 156;

const HEADER: Block[] = [
  { x: 80, y: 70, width: 210, height: 70, color: COLORS.black },
  { x: 940, y: 92, width: 120, height: 26, color: COLORS.quiet },
  { x: 1090, y: 92, width: 120, height: 26, color: COLORS.quiet },
  { x: 1250, y: 70, width: 120, height: 70, color: COLORS.orange },
];

const PICTURE_FRAME: Block = { x: 80, y: 210, width: 1290, height: 350, color: COLORS.white };

const PICTURE_COLUMNS: Block[] = Array.from({ length: COLUMN_COUNT }, (_, column) => {
  const isBright = column % 3 === 1;

  return {
    x: 110 + column * COLUMN_STEP,
    y: 240,
    width: 126,
    height: 290,
    color: isBright ? COLORS.orange : COLORS.quiet,
  };
});

const TEXT: Block[] = [
  { x: 80, y: 630, width: 640, height: 34, color: COLORS.black },
  { x: 80, y: 684, width: 470, height: 34, color: COLORS.black },
];

const BUTTON: Block = { x: 80, y: 760, width: 260, height: 84, color: COLORS.orange };

const BLOCKS = [...HEADER, PICTURE_FRAME, ...PICTURE_COLUMNS, ...TEXT, BUTTON];

function drawBlock(context: CanvasRenderingContext2D, { x, y, width, height, color }: Block) {
  const corner = Math.min(LARGEST_CORNER, height / 2);

  context.fillStyle = color;
  context.beginPath();
  context.roundRect(x, y, width, height, corner);
  context.fill();
}

export function drawDesign(context: CanvasRenderingContext2D) {
  BLOCKS.forEach((block) => drawBlock(context, block));
}
