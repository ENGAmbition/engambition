import { type CSSProperties, Fragment } from "react";
import type { Line } from "@/data/lines";

const NO_LIMIT = "100vw";

type FitLineProps = {
  line: Line;
  largest?: string;
};

type FitLinesProps = {
  lines: Line[];
};

/** A line of text as wide as the nearest container, and no larger than `largest`. */
export function FitLine({ line, largest = NO_LIMIT }: FitLineProps) {
  const style = {
    "--wide": line.wide,
    "--narrow": line.narrow,
    "--largest": largest,
  } as CSSProperties;

  return (
    <span className="fit-line" style={style}>
      {line.text}
    </span>
  );
}

/** The spaces between the lines keep them as separate words for screen readers. */
export function FitLines({ lines }: FitLinesProps) {
  return lines.map((line) => (
    <Fragment key={line.text}>
      <FitLine line={line} />{" "}
    </Fragment>
  ));
}
