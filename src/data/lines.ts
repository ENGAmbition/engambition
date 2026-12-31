/**
 * A line of very large text that is as wide as the page.
 *
 * `wide` and `narrow` are how wide the text is at a font size of 1px, in the wide letters used on
 * computers and the narrow ones used on phones. Knowing them up front lets the CSS work out the
 * font size on its own, so nothing jumps when the page loads or is resized. The README says how to
 * measure a new line.
 */
export type Line = {
  text: string;
  wide: number;
  narrow: number;
};

export const TITLE: Line[] = [
  { text: "Engineering", wide: 11.008, narrow: 5.885 },
  { text: "Ambition", wide: 8.175, narrow: 4.473 },
];

export const CONTACT_TITLE: Line[] = [
  { text: "Need something", wide: 14.394, narrow: 7.66 },
  { text: "built?", wide: 5.458, narrow: 2.915 },
];

export const NOT_FOUND_TITLE: Line[] = [
  { text: "Page", wide: 4.154, narrow: 2.192 },
  { text: "not found", wide: 9.25, narrow: 4.943 },
];
