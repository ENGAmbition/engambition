const LAYERS = ["bg-white", "bg-black", "bg-steel", "bg-white"];

/** Layers of an app that go up and down, until the real one shows up. */
export function Loader() {
  return (
    <div className="absolute inset-0 grid animate-appear place-items-center">
      <div className="relative h-[130px] w-[140px]">
        {LAYERS.map((color, index) => (
          <div
            key={index}
            style={{ top: index * 26, zIndex: -index, animationDelay: `${index * -0.16}s` }}
            className="absolute inset-x-0 animate-hover"
          >
            <div
              className={`mx-auto h-[62px] w-[100px] transform-[rotateX(55deg)_rotateZ(-40deg)] rounded-[6px] ${color}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
