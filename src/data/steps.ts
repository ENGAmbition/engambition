export type Step = {
  name: string;
  text: string;
};

/** There is one step for each layer of the 3D app, in the same order. */
export const STEPS: Step[] = [
  {
    name: "Idea",
    text: "It starts as a sketch. We figure out what you need and what it should do.",
  },
  {
    name: "Design",
    text: "Then we work out how it looks and where everything goes.",
  },
  {
    name: "Build",
    text: "We write the code, review it and clean it up.",
  },
  {
    name: "Release",
    text: "It goes live and people start using it.",
  },
];
