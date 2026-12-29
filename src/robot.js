// A small faceted robot that waves at the visitor. Built from plain shapes, so there is no model file to load.
import {
  Scene, PerspectiveCamera, WebGLRenderer, Group, Mesh, HemisphereLight, DirectionalLight,
  MeshStandardMaterial, MeshBasicMaterial, SphereGeometry, CylinderGeometry, CircleGeometry, TorusGeometry, IcosahedronGeometry,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const flat = (color, extra) => new MeshStandardMaterial({ color, flatShading: true, roughness: 0.55, metalness: 0.15, ...extra });

export function mountRobot(canvas, { still = false } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new Scene();
  const camera = new PerspectiveCamera(28, 1, 0.1, 50);

  // the site's own colours
  const white = flat("#f6f9fa");
  const teal = flat("#0a7a8c");
  const ink = flat("#0b1026", { roughness: 0.3 });
  const yellow = flat("#ffd43b", { emissive: "#6b5200" });
  const glow = new MeshBasicMaterial({ color: "#5ff2ff" });

  const add = (parent, geometry, material, x = 0, y = 0, z = 0) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  const box = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 2, r);

  const robot = new Group();
  scene.add(robot);

  const head = new Group();
  head.position.y = 0.95;
  robot.add(head);
  add(head, box(1.75, 1.3, 1.3, 0.42), white);
  add(head, box(1.38, 0.86, 0.2, 0.09), ink, 0, -0.02, 0.6);
  const eyes = [-0.3, 0.3].map((x) => add(head, new SphereGeometry(0.12, 12, 8), glow, x, 0.08, 0.71));
  const smile = add(head, new TorusGeometry(0.17, 0.028, 6, 14, Math.PI), glow, 0, -0.17, 0.72);
  smile.rotation.z = Math.PI;
  for (const x of [-0.95, 0.95]) add(head, new CylinderGeometry(0.27, 0.27, 0.22, 10), teal, x, 0, 0).rotation.z = Math.PI / 2;
  add(head, new CylinderGeometry(0.04, 0.04, 0.36, 6), ink, 0, 0.8, 0);
  const bulb = add(head, new IcosahedronGeometry(0.14, 0), yellow, 0, 1.06, 0);

  add(robot, new CylinderGeometry(0.2, 0.24, 0.24, 8), ink, 0, 0.2, 0);
  add(robot, box(1.34, 1.2, 0.95, 0.34), white, 0, -0.45, 0);
  add(robot, box(0.78, 0.56, 0.12, 0.05), teal, 0, -0.38, 0.47);
  const heart = add(robot, new IcosahedronGeometry(0.13, 0), yellow, 0, -0.38, 0.55);
  add(robot, new CylinderGeometry(0.5, 0.42, 0.22, 10), ink, 0, -1.14, 0);
  for (const x of [-0.34, 0.34]) {
    add(robot, new CylinderGeometry(0.15, 0.15, 0.42, 8), teal, x, -1.42, 0);
    add(robot, box(0.5, 0.26, 0.66, 0.12), white, x, -1.72, 0.08);
  }

  // an arm is an upper part and a forearm, each turning at its own joint
  const arm = (side) => {
    const shoulder = new Group();
    shoulder.position.set(side * 0.82, -0.08, 0);
    robot.add(shoulder);
    add(shoulder, new IcosahedronGeometry(0.2, 1), teal);
    add(shoulder, new CylinderGeometry(0.12, 0.12, 0.52, 8), white, 0, -0.32, 0);
    const elbow = new Group();
    elbow.position.y = -0.62;
    shoulder.add(elbow);
    add(elbow, new IcosahedronGeometry(0.14, 1), ink);
    add(elbow, new CylinderGeometry(0.15, 0.12, 0.46, 8), white, 0, -0.28, 0);
    add(elbow, new IcosahedronGeometry(0.21, 1), teal, 0, -0.62, 0);
    return { shoulder, elbow };
  };
  const waving = arm(1);
  const resting = arm(-1);
  resting.shoulder.rotation.z = -0.22;

  const shadow = add(scene, new CircleGeometry(1.15, 40), new MeshBasicMaterial({ color: "#0b1026", transparent: true, opacity: 0.1 }), 0, -1.87, 0);
  shadow.rotation.x = -Math.PI / 2;

  scene.add(new HemisphereLight("#ffffff", "#8fb6c2", 2.1));
  const sun = new DirectionalLight("#ffffff", 1.7);
  sun.position.set(3, 4, 5);
  scene.add(sun);

  const pointer = { x: 0, y: 0 };
  const onPointer = (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 500));
    pointer.y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / 400));
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep the whole robot and its waving hand in view on narrow screens
    camera.position.set(0, 0.75, Math.max(9.2, 7.6 / camera.aspect));
    camera.lookAt(0, -0.05, 0);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  };

  let frame = 0;
  let waveFrom = 0;
  let now = 0;
  const pose = (t) => {
    const waveAge = t - waveFrom;
    // waves for three seconds, then lowers the hand for a while
    const up = still ? 1 : Math.min(1, Math.max(0, Math.min(waveAge * 3, (3.2 - (waveAge % 7)) * 3)));
    waving.shoulder.rotation.z = 0.22 + up * 1.75;
    waving.elbow.rotation.z = up * (0.95 + (still ? 0 : Math.sin(t * 9) * 0.45));
    robot.position.y = still ? 0 : Math.sin(t * 1.8) * 0.05;
    robot.rotation.y += (pointer.x * 0.25 - robot.rotation.y) * 0.05;
    head.rotation.y += (pointer.x * 0.45 - head.rotation.y) * 0.08;
    head.rotation.x += (pointer.y * 0.2 - head.rotation.x) * 0.08;
    head.rotation.z = still ? 0 : up * Math.sin(t * 2.2) * 0.05;
    const blink = !still && t % 3.6 < 0.12 ? 0.12 : 1;
    eyes.forEach((e) => { e.scale.y = blink; });
    bulb.scale.setScalar(1 + (still ? 0 : Math.sin(t * 4) * 0.12));
    heart.rotation.y = t;
  };
  const tick = (ms) => {
    now = ms / 1000;
    pose(now);
    renderer.render(scene, camera);
    frame = requestAnimationFrame(tick);
  };

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  pose(0);
  resize();

  // draws only while on screen
  const seen = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    if (e.isIntersecting && !still) {
      waveFrom = performance.now() / 1000;
      frame = requestAnimationFrame(tick);
    }
  }, { threshold: 0.2 });
  seen.observe(canvas);
  if (!still) window.addEventListener("pointermove", onPointer);

  return {
    wave() { waveFrom = now; },
    dispose() {
      cancelAnimationFrame(frame);
      seen.disconnect();
      sizes.disconnect();
      window.removeEventListener("pointermove", onPointer);
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
      renderer.dispose();
    },
  };
}
