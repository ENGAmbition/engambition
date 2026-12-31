import { type ColorName, COLORS } from "@/scene/constants";

type Word = [text: string, color: ColorName];

const FONT = "600 46px ui-monospace, Menlo, Consolas, monospace";
const START = { x: 90, y: 78 };
const LINE_HEIGHT = 70;

const CODE: Word[][] = [
  [
    ["export default function ", "orange"],
    ["Pipeline", "white"],
    ["() {", "grey"],
  ],
  [
    ["  const ", "orange"],
    ["[program, pick] = ", "white"],
    ["useState", "orange"],
    ["(CLINIC);", "white"],
  ],
  [],
  [
    ["  return ", "orange"],
    ["(", "grey"],
  ],
  [
    ["    <Pipe ", "white"],
    ["flow", "orange"],
    ["={program}>", "grey"],
  ],
  [
    ["      <Title>", "white"],
    ["Pipeline", "grey"],
    ["</Title>", "white"],
  ],
  [
    ["      <Programs ", "white"],
    ["onPick", "orange"],
    ["={pick} />", "grey"],
  ],
  [["      <SignUp />", "white"]],
  [["    </Pipe>", "white"]],
  [["  );", "grey"]],
  [["}", "grey"]],
];

function drawLine(context: CanvasRenderingContext2D, line: Word[], y: number) {
  let { x } = START;

  line.forEach(([text, color]) => {
    context.fillStyle = COLORS[color];
    context.fillText(text, x, y);
    x += context.measureText(text).width;
  });
}

export function drawCode(context: CanvasRenderingContext2D) {
  context.font = FONT;
  context.textBaseline = "top";
  CODE.forEach((line, row) => drawLine(context, line, START.y + row * LINE_HEIGHT));
}
