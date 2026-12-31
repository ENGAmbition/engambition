import { MathUtils, PerspectiveCamera } from "three";

export type Room = {
  width: number;
  height: number;
};

const FIELD_OF_VIEW = 26;
const DISTANCE = 12;

export function createCamera(): PerspectiveCamera {
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 1, 60);

  camera.position.z = DISTANCE;

  return camera;
}

/** How much the camera can see around the app, in 3D units. */
export function getRoom(camera: PerspectiveCamera): Room {
  const halfAngle = MathUtils.degToRad(camera.fov / 2);
  const height = 2 * camera.position.z * Math.tan(halfAngle);

  return { width: height * camera.aspect, height };
}
