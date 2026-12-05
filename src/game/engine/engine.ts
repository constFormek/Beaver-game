import {
  CANVAS_TARGET_H,
  CANVAS_TARGET_W,
  DEV_MOVING_SPEED,
  TILE_SIZE,
} from "../constants";
import { clamp } from "../helpers";
import { spritesToLoadMap } from "../state";
import type {
  LoadedSprites,
  Size,
  SpriteName,
  SpritesStorage,
  SpriteState,
} from "../types";
import { world } from "../world/world";
import { camera } from "./camera";
import { wasActionMade } from "./controls";
import { handleKeyDown, handleKeyUp, handleLostFocus } from "./input";
import { player } from "./player";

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
let dt: number | null = null;

let ctx: CanvasRenderingContext2D | null = null;

let loadedSprites: LoadedSprites;

const loadImages = async () => {
  const promiseList: Promise<void>[] = [];
  const spritesStorage: SpritesStorage = {};
  const spritesToLoadArray = Object.entries(spritesToLoadMap) as [
    SpriteName,
    (typeof spritesToLoadMap)[SpriteName],
  ][];

  spritesToLoadArray.forEach((sprite) => {
    const [spriteName, states] = sprite;
    // eg. ["beaver", { "idle": ["beaver-idle-up", "beaver-idle-down"]}]

    const statesToLoadArray = Object.entries(states) as [
      SpriteState,
      string[],
    ][];
    // eg. ["idle", ["beaver-idle-up", "beaver-idle-down"]]

    statesToLoadArray.forEach((state) => {
      const [stateName, fileNamesToLoad] = state;

      fileNamesToLoad.forEach((fileName) => {
        const path = `/assets/sprites/${spriteName}/${fileName}.png`;
        const image = new Image();
        image.src = path;

        const imageObject = image.decode();
        promiseList.push(imageObject);

        spritesStorage[spriteName] ??= {};
        spritesStorage[spriteName][stateName] ??= {};
        spritesStorage[spriteName][stateName][fileName] = image;
        console.log(spritesStorage);
      });
    });
  });
  await Promise.all(promiseList);

  return spritesStorage as LoadedSprites;
};

const update = (ctx: CanvasRenderingContext2D) => {
  if (!dt || !ctx) return;
  const moveUp = () => {
    if (!dt) return;
    const newY = player.y - DEV_MOVING_SPEED * dt;
    player.y = newY;
    player.direction = "beaver-idle-up"
  };

  const moveDown = () => {
    if (!dt) return;
    const newY = player.y + DEV_MOVING_SPEED * dt;
    player.y = newY;
    player.direction = "beaver-idle-down"
  };

  const moveLeft = () => {
    if (!dt) return;
    const newX = player.x - DEV_MOVING_SPEED * dt;
    player.x = newX;
    player.direction = "beaver-idle-left"
  };

  const moveRight = () => {
    if (!dt) return;
    const newX = player.x + DEV_MOVING_SPEED * dt;
    player.x = newX;
    player.direction = "beaver-idle-right"
  };

  if (wasActionMade("moveUp")) moveUp();
  if (wasActionMade("moveDown")) moveDown();
  if (wasActionMade("moveLeft")) moveLeft();
  if (wasActionMade("moveRight")) moveRight();

  player.x = clamp(
    player.x,
    0,
    world.sizeInTiles.width * TILE_SIZE - ctx.canvas.width,
  );
  player.y = clamp(
    player.y,
    0,
    world.sizeInTiles.height * TILE_SIZE - ctx.canvas.height,
  );
};

const step = (timestamp: number) => {
  if (!isGameRunning || !ctx) return;

  if (lastTimeStamp == null) lastTimeStamp = timestamp;

  dt = (timestamp - lastTimeStamp) / 1000;
  lastTimeStamp = timestamp;

  update(ctx);

  render(ctx);
  lastFrameId = requestAnimationFrame(step);
};

const render = (ctx: CanvasRenderingContext2D) => {
  // reset state
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  ctx.save();

  ctx.translate(-camera.x, -camera.y);

  // grid loading
  for (let i = 0; i < world.sizeInTiles.width; i++) {
    const x = TILE_SIZE * i + 0.5;

    for (let j = 0; j < world.sizeInTiles.height; j++) {
      const y = TILE_SIZE * j + 0.5;

      ctx.strokeRect(x, y, TILE_SIZE, TILE_SIZE);
    }
  }

  // beaver loading
  ctx.drawImage(
    loadedSprites[player.sprite]["idle"][player.direction],
    player.x,
    player.y,
  );

  ctx.restore();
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
});

export const initializeGame = async (
  canvas: HTMLCanvasElement,
  wrapper: HTMLDivElement,
): Promise<void> => {
  ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Ctx cannot be null");

  ro.observe(wrapper);

  try {
    loadedSprites = await loadImages();
    console.log(loadedSprites);
  } catch (error) {
    isGameRunning = false;
    console.error(error);
  }

  // something in here is fucked up so enable strict mode later

  //initialize game objects

  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);
  window.addEventListener("blur", handleLostFocus);
  document.addEventListener("visibilitychange", handleLostFocus);

  // render the first frame
  render(ctx);
  // return the promise
  return;
};

export const startGame = () => {
  isGameRunning = true;
  lastTimeStamp = null;
  lastFrameId = requestAnimationFrame(step);
};

export const stopGame = () => {
  isGameRunning = false;
  ro.disconnect();

  if (lastFrameId) cancelAnimationFrame(lastFrameId);

  window.removeEventListener("keydown", handleKeyDown);
  window.removeEventListener("keyup", handleKeyUp);
  window.removeEventListener("blur", handleLostFocus);
  document.removeEventListener("visibilitychange", handleLostFocus);
};

export const pause = () => {};
