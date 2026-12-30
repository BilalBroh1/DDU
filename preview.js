import { createScene } from "./model.js";

const canvas = document.querySelector("#model");
const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
if (context) {
  const scene = createScene(context, document.querySelector("race-display"));
  const button = document.querySelector("button");
  document.querySelector("img").hidden = true;
  canvas.hidden = button.hidden = false;
  let paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lastX = null;
  function sync() {
    button.textContent = paused ? "Spin" : "Pause";
    scene.play(!paused && lastX === null && !document.hidden);
  }
  canvas.onpointerdown = (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    lastX = event.clientX;
    sync();
  };
  canvas.onpointermove = (event) => {
    if (!event.isPrimary || lastX === null) return;
    scene.turn(((event.clientX - lastX) * Math.PI) / canvas.clientWidth);
    lastX = event.clientX;
  };
  canvas.onlostpointercapture = () => {
    lastX = null;
    sync();
  };
  canvas.onkeydown = (event) => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    paused = true;
    sync();
    scene.turn(((event.key === "ArrowLeft" ? -1 : 1) * Math.PI) / 12);
  };
  button.onclick = () => {
    paused = !paused;
    sync();
  };
  document.addEventListener("visibilitychange", sync);
  sync();
}
