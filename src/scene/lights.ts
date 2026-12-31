import {
  AmbientLight,
  DirectionalLight,
  PMREMGenerator,
  type Scene,
  type Texture,
  type WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const BRIGHTNESS = 1.75;
const REFLECTION_BLUR = 0.03;
const SHADOW_SIZE = 2048;
const SHADOW_REACH = 4;

function createSun(): DirectionalLight {
  const sun = new DirectionalLight("#ffffff", BRIGHTNESS);
  const { shadow } = sun;

  sun.position.set(-3, 7, 6);
  sun.castShadow = true;
  shadow.mapSize.set(SHADOW_SIZE, SHADOW_SIZE);
  shadow.radius = 5;
  shadow.bias = -0.0006;
  Object.assign(shadow.camera, {
    left: -SHADOW_REACH,
    right: SHADOW_REACH,
    top: SHADOW_REACH,
    bottom: -SHADOW_REACH,
    near: 1,
    far: 20,
  });

  return sun;
}

/** What the bolts reflect. */
function createReflections(renderer: WebGLRenderer) {
  const maker = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const reflections = maker.fromScene(room, REFLECTION_BLUR);

  room.dispose();
  maker.dispose();

  return reflections;
}

type Lights = {
  reflections: Texture;
  dispose: () => void;
};

/**
 * Lights the scene. The reflections are only for the bolts: as `scene.environment` they would also
 * light up the layers and wash them out.
 */
export function addLights(scene: Scene, renderer: WebGLRenderer): Lights {
  const sun = createSun();
  const reflections = createReflections(renderer);

  scene.add(sun, new AmbientLight("#ffffff", BRIGHTNESS));

  function dispose() {
    sun.dispose();
    reflections.dispose();
  }

  return { reflections: reflections.texture, dispose };
}
