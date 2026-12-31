import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const PICTURE = { width: 1440, height: 900 };
const SLAB = { width: 3.2, height: 2, depth: 0.15, corner: 0.09 };
const SPREAD = 0.72;
const BOLT_RISE = 0.5;
const FRAME = 84;
const COLORS = { orange: "#ff5a1f", black: "#12100f", white: "#ffffff", grey: "#dedbd5" };
const LAYING = { x: -0.98, z: 0.62 };
const FACING = { x: -0.2, z: 0.06 };
const DRAG = 0.006;
const PHONE = 820;

const isStill = matchMedia("(prefers-reduced-motion: reduce)").matches;
const stage = document.querySelector(".stage");
const canvas = stage.querySelector("canvas");
const steps = [...document.querySelectorAll(".steps li")];
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(26, 1, 1, 60);
const app = new THREE.Group();
const turn = { wanted: 0, now: 0, tilt: 0, tiltNow: 0, open: 0, openNow: 0, dragFrom: null };
const { clamp, lerp, smoothstep } = THREE.MathUtils;
let renderer;

/* What's drawn on each layer ------------------------------------------------ */

function createPicture(background, draw) {
  const picture = document.createElement("canvas");
  const context = picture.getContext("2d");

  picture.width = PICTURE.width;
  picture.height = PICTURE.height;
  context.fillStyle = background;
  context.fillRect(0, 0, PICTURE.width, PICTURE.height);
  draw(context);

  return picture;
}

/** A line that wobbles a bit, like someone drew it. */
function sketchLine(context, points) {
  context.beginPath();
  points.forEach(([x, y], index) => {
    if (index === 0) {
      context.moveTo(x, y);

      return;
    }

    const [fromX, fromY] = points[index - 1];

    for (let step = 1; step <= 12; step++) {
      const along = step / 12;
      const wobble = Math.sin(along * 7 + index * 2 + x) * 4;

      context.lineTo(lerp(fromX, x, along) + wobble, lerp(fromY, y, along) + wobble * 0.7);
    }
  });
  context.stroke();
}

function sketchBox(context, x, y, width, height) {
  sketchLine(context, [
    [x, y],
    [x + width, y + 4],
    [x + width - 3, y + height],
    [x + 2, y + height - 4],
    [x - 2, y - 10],
  ]);
}

function drawSketch(context) {
  context.strokeStyle = COLORS.black;
  context.lineWidth = 12;
  context.lineCap = "round";
  context.lineJoin = "round";
  sketchBox(context, 80, 70, 210, 80);
  sketchLine(context, [[960, 110], [1080, 110]]);
  sketchLine(context, [[1120, 110], [1220, 110]]);
  sketchBox(context, 1260, 72, 110, 74);
  sketchBox(context, 80, 220, 1290, 340);
  sketchLine(context, [[80, 220], [1370, 560]]);
  sketchLine(context, [[1370, 220], [80, 560]]);
  sketchLine(context, [[80, 650], [720, 646]]);
  sketchLine(context, [[80, 700], [560, 702]]);
  context.strokeStyle = COLORS.orange;
  sketchBox(context, 80, 760, 260, 84);
  sketchLine(context, [[640, 800], [380, 802], [420, 772]]);
  sketchLine(context, [[380, 802], [424, 834]]);
}

function drawBlock(context, x, y, width, height, color) {
  context.fillStyle = color;
  context.beginPath();
  context.roundRect(x, y, width, height, Math.min(18, height / 2));
  context.fill();
}

function drawDesign(context) {
  const quiet = "#b9b4ab";

  drawBlock(context, 80, 70, 210, 70, COLORS.black);
  drawBlock(context, 940, 92, 120, 26, quiet);
  drawBlock(context, 1090, 92, 120, 26, quiet);
  drawBlock(context, 1250, 70, 120, 70, COLORS.orange);
  drawBlock(context, 80, 210, 1290, 350, COLORS.white);

  for (let column = 0; column < 8; column++) {
    drawBlock(context, 110 + column * 156, 240, 126, 290, column % 3 === 1 ? COLORS.orange : quiet);
  }

  drawBlock(context, 80, 630, 640, 34, COLORS.black);
  drawBlock(context, 80, 684, 470, 34, COLORS.black);
  drawBlock(context, 80, 760, 260, 84, COLORS.orange);
}

const CODE = [
  [["export default function ", "orange"], ["Pipeline", "white"], ["() {", "grey"]],
  [["  const ", "orange"], ["[program, pick] = ", "white"], ["useState", "orange"], ["(CLINIC);", "white"]],
  [],
  [["  return ", "orange"], ["(", "grey"]],
  [["    <Pipe ", "white"], ["flow", "orange"], ["={program}>", "grey"]],
  [["      <Title>", "white"], ["Pipeline", "grey"], ["</Title>", "white"]],
  [["      <Programs ", "white"], ["onPick", "orange"], ["={pick} />", "grey"]],
  [["      <SignUp />", "white"]],
  [["    </Pipe>", "white"]],
  [["  );", "grey"]],
  [["}", "grey"]],
];

function drawCode(context) {
  context.font = "600 46px ui-monospace, Menlo, Consolas, monospace";
  context.textBaseline = "top";
  CODE.forEach((line, row) => {
    let x = 90;

    line.forEach(([text, color]) => {
      context.fillStyle = COLORS[color];
      context.fillText(text, x, 78 + row * 70);
      x += context.measureText(text).width;
    });
  });
}

function drawRelease(context) {
  const { width, height } = PICTURE;

  // The frame leaves room for the bolts
  context.drawImage(document.getElementById("pipeline"), FRAME, FRAME * 0.62, width - FRAME * 2, height - FRAME * 1.24);
}

const LAYERS = [
  { background: COLORS.white, edge: COLORS.white, draw: drawSketch },
  { background: COLORS.grey, edge: COLORS.grey, draw: drawDesign },
  { background: "#1d1a18", edge: "#1d1a18", draw: drawCode },
  { background: COLORS.white, edge: COLORS.white, draw: drawRelease },
];

/* Building it ----------------------------------------------------------------- */

function createSlabShape() {
  const { width, height, corner } = SLAB;
  const [x, y] = [-width / 2, -height / 2];
  const shape = new THREE.Shape();

  shape.moveTo(x + corner, y);
  shape.lineTo(x + width - corner, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + corner);
  shape.lineTo(x + width, y + height - corner);
  shape.quadraticCurveTo(x + width, y + height, x + width - corner, y + height);
  shape.lineTo(x + corner, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - corner);
  shape.lineTo(x, y + corner);
  shape.quadraticCurveTo(x, y, x + corner, y);

  return shape;
}

/** The picture goes edge to edge, so it's placed from where each point is on the slab. */
function stretchPicture(geometry) {
  const { position, uv } = geometry.attributes;

  for (let index = 0; index < position.count; index++) {
    uv.setXY(index, position.getX(index) / SLAB.width + 0.5, position.getY(index) / SLAB.height + 0.5);
  }
}

function createLayer({ background, edge, draw }, geometry) {
  const texture = new THREE.CanvasTexture(createPicture(background, draw));

  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  const face = new THREE.MeshLambertMaterial({ map: texture });
  const side = new THREE.MeshLambertMaterial({ color: edge });
  const layer = new THREE.Mesh(geometry, [face, side]);

  layer.castShadow = true;
  layer.receiveShadow = true;

  return layer;
}

function createBolt() {
  const bolt = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({ color: COLORS.black, roughness: 0.35, metalness: 0.4 });
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.08, 6), material);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.52, 16), material);

  shaft.position.y = -0.3;
  [head, shaft].forEach((part) => {
    part.castShadow = true;
    bolt.add(part);
  });
  bolt.rotation.x = Math.PI / 2;

  return bolt;
}

function buildApp() {
  const { depth, width, height } = SLAB;
  const geometry = new THREE.ExtrudeGeometry(createSlabShape(), { depth, bevelEnabled: false, curveSegments: 10 });
  const inset = 0.13;

  stretchPicture(geometry);

  const layers = LAYERS.map((layer) => createLayer(layer, geometry));
  const bolts = [-1, 1].flatMap((x) =>
    [-1, 1].map((y) => {
      const bolt = createBolt();

      bolt.position.set(x * (width / 2 - inset), y * (height / 2 - inset), 0);

      return bolt;
    }),
  );

  app.add(...layers, ...bolts);
  scene.add(app);

  return { layers, bolts };
}

function light() {
  const maker = new THREE.PMREMGenerator(renderer);
  const sun = new THREE.DirectionalLight("#ffffff", 1.75);

  scene.environment = maker.fromScene(new RoomEnvironment(), 0.03).texture;
  sun.position.set(-3, 7, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0006;
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 });
  scene.add(sun, new THREE.AmbientLight("#ffffff", 1.75));
}

/* Moving it ------------------------------------------------------------------- */

function isPhone() {
  return innerWidth <= PHONE;
}

/** Where a step sits once you've scrolled to it. On phones the app covers the top half. */
function getRestingPlace() {
  return isPhone() ? innerHeight / 2 : 0;
}

/** How far along each step is: 0 when it shows up at the bottom, 1 once it's in place. */
function getProgress() {
  const rest = getRestingPlace();

  return steps.map((step) => {
    return clamp((innerHeight - step.getBoundingClientRect().top) / (innerHeight - rest), 0, 1);
  });
}

/** Goes from 0 to 1 while the last step is on screen. */
function getFinish() {
  const past = getRestingPlace() - steps.at(-1).getBoundingClientRect().top;

  return clamp(past / (innerHeight * 0.4), 0, 1);
}

function placeParts({ layers, bolts }, progress, seconds) {
  let z = 0;

  layers.forEach((layer, index) => {
    const joined = index === 0 ? 1 : smoothstep(progress[index], 0.35, 0.95);
    const gap = index === 0 ? 0 : SPREAD * (1 - joined) + turn.openNow * 0.3 * joined;
    const bob = isStill ? 0 : Math.sin(seconds * 1.1 + index * 1.3) * 0.025 * (1 - joined);

    z += index === 0 ? 0 : SLAB.depth + gap;
    layer.position.z = z + bob;
  });

  const screwed = smoothstep(getFinish(), 0, 0.6);
  const top = z + SLAB.depth + 0.04;

  bolts.forEach((bolt) => {
    const rise = (1 - screwed) * BOLT_RISE + turn.openNow * 0.3 * screwed;

    bolt.position.z = top + rise;
    bolt.rotation.y = rise * 14;
  });

  return z + SLAB.depth;
}

function placeApp(tall, progress) {
  const isSmall = isPhone();
  const facing = smoothstep(getFinish(), 0.35, 1);
  const away = isSmall ? 1 : smoothstep(progress[0], 0, 1);
  const { width: roomX, height: roomY } = getRoom();
  const laying = Math.min(roomX / 3.95, (roomY * (isSmall ? 0.78 : 0.86)) / 4.9);
  const hero = Math.min(roomX / 4.2, (roomY * 0.54) / 4.6);
  const faced = Math.min((roomX * 0.8) / SLAB.width, (roomY * 0.8) / SLAB.height);
  const scale = lerp(lerp(hero, laying, away), faced, facing);

  app.rotation.order = "XYZ";
  app.rotation.set(
    lerp(LAYING.x, FACING.x, facing) + turn.tiltNow,
    0,
    lerp(LAYING.z, FACING.z, facing) + turn.now * (1 - facing),
  );
  app.scale.setScalar(scale);
  // Turning it around its middle keeps it in the middle
  app.position.set(0, 0, -tall / 2).applyEuler(app.rotation).multiplyScalar(scale);
  app.position.y += lerp(roomY * (isSmall ? -0.06 : 0.15), 0, isSmall ? facing : away);
  app.rotation.y += turn.now * facing * 0.6;
}

function getRoom() {
  const height = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));

  return { width: height * camera.aspect, height };
}

function ease(seconds) {
  const amount = 1 - Math.exp(-seconds * 7);

  if (!turn.dragFrom) {
    turn.wanted *= Math.exp(-seconds * 0.9);
  }

  turn.now += (turn.wanted - turn.now) * amount;
  turn.tiltNow += (turn.tilt - turn.tiltNow) * amount;
  turn.openNow += (turn.open - turn.openNow) * amount;
}

function watchPointer() {
  stage.addEventListener("pointerdown", (event) => {
    turn.dragFrom = { x: event.clientX, wanted: turn.wanted };
    turn.open = 1;
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener("pointermove", ({ clientX, clientY, pointerType }) => {
    if (turn.dragFrom) {
      turn.wanted = turn.dragFrom.wanted + (clientX - turn.dragFrom.x) * DRAG;
    }

    if (pointerType === "mouse") {
      turn.open = 1;
      turn.tilt = (clientY / innerHeight - 0.5) * 0.22;
    }
  });
  ["pointerup", "pointercancel"].forEach((name) => {
    stage.addEventListener(name, ({ pointerType }) => {
      turn.dragFrom = null;
      turn.open = pointerType === "mouse" ? 1 : 0;
    });
  });
  stage.addEventListener("pointerleave", () => {
    turn.open = 0;
    turn.tilt = 0;
  });
}

/* Starting -------------------------------------------------------------------- */

function fitCanvas() {
  const { clientWidth, clientHeight } = stage;

  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(clientWidth, clientHeight, false);
  camera.aspect = clientWidth / clientHeight;
  camera.updateProjectionMatrix();
}

function isOnScreen() {
  const { bottom } = stage.getBoundingClientRect();

  return bottom > 0;
}

async function start() {
  await document.getElementById("pipeline").decode();

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  camera.position.z = 12;
  light();

  const parts = buildApp();

  let last = performance.now();

  function draw(now) {
    const seconds = Math.min((now - last) / 1000, 0.05);

    last = now;

    if (!isOnScreen()) {
      return;
    }

    ease(seconds);

    const progress = getProgress();
    const tall = placeParts(parts, progress, now / 1000);

    placeApp(tall, progress);
    renderer.render(scene, camera);
  }

  // Drawing straight after a resize stops it from flashing
  new ResizeObserver(() => {
    fitCanvas();
    draw(performance.now());
  }).observe(stage);
  watchPointer();
  renderer.setAnimationLoop(draw);
  window.isReady = true;
}

start().catch((error) => {
  // Without 3D it's still a normal page
  console.error(error);
  canvas.remove();
});
