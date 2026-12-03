import { CANVAS_TARGET_H, CANVAS_TARGET_W, TILE_SIZE } from "../constants";
import type { Size } from "../types";
import { wasActionMade } from "./controls";
import { handleKeyDown, handleKeyUp, handleLostFocus } from "./input";

//
let scale: number = 1;
let internalSize: Size = {
  width: 1,
  height: 1,
};
// this belongs elsewhere

let isGameRunning = false;
let lastTimeStamp: number | null = null;
let lastFrameId: number | null = null;

let ctx: CanvasRenderingContext2D | null = null;

const step = (timestamp: number) => {
  if (!isGameRunning) return;
  
  if (lastTimeStamp == null) lastTimeStamp = timestamp;

  const elapsed = (timestamp - lastTimeStamp) / 1000;
  lastTimeStamp = timestamp;

    console.log("asdad")
    console.log("czy akcja zostala wykonana: ", wasActionMade("moveUp"));
    
  lastFrameId = requestAnimationFrame(step);
}; 

const render = () => {
  if (!ctx) return;
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  const tileBuffer = 1;

  const colsCount = Math.ceil(ctx.canvas.width / TILE_SIZE) + tileBuffer;
  const rowsCount = Math.ceil(ctx.canvas.height / TILE_SIZE) + tileBuffer;

  ctx.strokeStyle = "#fff";

  for (let i = 0; i < colsCount; i++) {
    const x = TILE_SIZE * i + 0.5;

    for (let j = 0; j < rowsCount; j++) {
      const y = TILE_SIZE * j + 0.5;

      ctx.strokeRect(x, y, TILE_SIZE, TILE_SIZE);
    }
  }

  // temporary - beaver drawing
  ctx.fillStyle = "#A7754D";
  ctx.fillRect(200, 200, 16, 32);
};

const ro = new ResizeObserver((entries) => {
  const entry = entries[0];
  if (!entry || !ctx) return;

  const { width, height } = entry.contentRect;
  const colsCount = width / CANVAS_TARGET_W;
  const rowsCount = height / CANVAS_TARGET_H;
  scale = Math.max(1, Math.floor(Math.min(colsCount, rowsCount)));

  internalSize = {
    width: Math.ceil(width / scale),
    height: Math.ceil(height / scale),
  };

  const displaySize = {
    width: internalSize.width * scale,
    height: internalSize.height * scale,
  };

  ctx.canvas.width = internalSize.width;
  ctx.canvas.height = internalSize.height;

  ctx.imageSmoothingEnabled = false;

  ctx.canvas.style.width = `${displaySize.width}px`;
  ctx.canvas.style.height = `${displaySize.height}px`;

  render();
});

export const start = (canvas: HTMLCanvasElement, wrapper: HTMLDivElement) => {
  if (isGameRunning) return;
  ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Ctx cannot be null");

  isGameRunning = true;

  ro.observe(wrapper);

  // input listeners
  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);
  window.addEventListener("blur", handleLostFocus);
  document.addEventListener("visibilitychange", handleLostFocus);

  // preloading

  lastFrameId = requestAnimationFrame(step);
};

export const stop = () => {
  isGameRunning = false;
  ctx = null;
  ro.disconnect();

  if (lastFrameId)
    cancelAnimationFrame(lastFrameId)

  window.removeEventListener("keydown", handleKeyDown);
  window.removeEventListener("keyup", handleKeyUp);
  window.removeEventListener("blur", handleLostFocus);
  document.removeEventListener("visibilitychange", handleLostFocus);
};

export const pause = () => {};
