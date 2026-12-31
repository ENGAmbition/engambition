const HEAD = "50,3 91,26.5 91,73.5 50,97 9,73.5 9,26.5";
const SOCKET = "50,33 64.7,41.5 64.7,58.5 50,67 35.3,58.5 35.3,41.5";

/** The top of a hex bolt. It turns when the `group` around it is hovered. */
export function Bolt() {
  return (
    <svg
      viewBox="0 0 100 100"
      className="block w-full transition-transform duration-700 ease-[cubic-bezier(0.3,1.4,0.5,1)] group-hover:rotate-180"
    >
      <polygon points={HEAD} className="fill-black" />
      <circle cx="50" cy="50" r="33" className="fill-steel" />
      <polygon points={SOCKET} className="fill-orange" />
    </svg>
  );
}
