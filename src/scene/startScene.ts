import { Group, Scene, type WebGLRenderer } from "three";
import { createBolts, placeBolts } from "@/scene/bolts";
import { createCamera, getRoom } from "@/scene/camera";
import { REDUCED_MOTION_QUERY } from "@/scene/constants";
import { disposeMeshes } from "@/scene/dispose";
import { createLayers, placeLayers } from "@/scene/layers";
import { addLights } from "@/scene/lights";
import { runWhileVisible } from "@/scene/loop";
import { placeApp } from "@/scene/placeApp";
import { watchPointer } from "@/scene/pointer";
import { createRenderer, disposeRenderer, fitToStage } from "@/scene/renderer";
import { getFinish, getProgress, getView } from "@/scene/scroll";

type SceneOptions = {
  /** The element the scene fills. */
  stage: HTMLElement;
  /** Scrolling to each of these joins one more layer. */
  steps: Element[];
  /** What the finished app looks like. */
  pictureUrl: string;
  /** Aborting it stops the scene and cleans it up. */
  signal: AbortSignal;
};

async function loadPicture(url: string): Promise<HTMLImageElement> {
  const picture = new Image();

  picture.src = url;
  await picture.decode();

  return picture;
}

function buildScene(
  renderer: WebGLRenderer,
  picture: HTMLImageElement,
  { stage, steps, signal }: SceneOptions,
) {
  const scene = new Scene();
  const app = new Group();
  const camera = createCamera();
  const layers = createLayers(picture);
  const lights = addLights(scene, renderer);
  const bolts = createBolts(lights.reflections);
  const reducedMotion = matchMedia(REDUCED_MOTION_QUERY);
  const { motion, ease } = watchPointer(stage, signal);

  function drawFrame(now: number, seconds: number) {
    const view = getView(stage);
    const progress = getProgress(steps, view);
    const finish = getFinish(steps, view);

    ease(seconds);

    const stackHeight = placeLayers(layers, {
      progress,
      open: motion.open,
      seconds: now / 1000,
      isStill: reducedMotion.matches,
    });

    placeBolts(bolts, { stackHeight, finish, open: motion.open });
    placeApp(app, {
      room: getRoom(camera),
      isPhone: view.isPhone,
      firstStep: progress[0] ?? 0,
      finish,
      stackHeight,
      motion,
    });
    renderer.render(scene, camera);
  }

  app.add(...layers, ...bolts);
  scene.add(app);

  const drawNow = runWhileVisible(stage, drawFrame, signal);

  // Drawing straight after a resize stops it from flashing
  function resize() {
    fitToStage(renderer, camera, stage);
    drawNow();
  }

  const resizeObserver = new ResizeObserver(resize);

  function cleanUp() {
    resizeObserver.disconnect();
    lights.dispose();
    disposeMeshes(scene);
    disposeRenderer(renderer);
  }

  resize();
  stage.append(renderer.domElement);
  resizeObserver.observe(stage);
  signal.addEventListener("abort", cleanUp, { once: true });
}

/** Shows the 3D app on the stage. Fails if the browser can't do 3D. */
export async function startScene(options: SceneOptions): Promise<void> {
  const renderer = createRenderer();

  try {
    const picture = await loadPicture(options.pictureUrl);

    options.signal.throwIfAborted();
    buildScene(renderer, picture, options);
  } catch (error) {
    disposeRenderer(renderer);

    throw error;
  }
}
