import { type PerspectiveCamera, WebGLRenderer } from "three";

const LARGEST_PIXEL_RATIO = 2;

/** Throws if the browser doesn't have WebGL. */
export function createRenderer(): WebGLRenderer {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });

  renderer.shadowMap.enabled = true;
  renderer.domElement.className = "block size-full animate-appear";

  return renderer;
}

export function fitToStage(
  renderer: WebGLRenderer,
  camera: PerspectiveCamera,
  { clientWidth, clientHeight }: HTMLElement,
) {
  renderer.setPixelRatio(Math.min(devicePixelRatio, LARGEST_PIXEL_RATIO));
  renderer.setSize(clientWidth, clientHeight, false);
  camera.aspect = clientWidth / Math.max(clientHeight, 1);
  camera.updateProjectionMatrix();
}

export function disposeRenderer(renderer: WebGLRenderer) {
  renderer.domElement.remove();
  renderer.dispose();
  renderer.forceContextLoss();
}
