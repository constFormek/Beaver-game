import { CANVAS_TARGET_H, CANVAS_TARGET_W, TILE_SIZE } from "../constants";
import { ENTITY_DEFS } from "../entities/definitions";
import { clamp } from "../helpers";
import { spritesToLoadMap } from "../state";
import type {
  Entity,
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

const deadzoneMargin = 6 * TILE_SIZE; // 72px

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

  const loadImage = async (src: string) => {
    const img = new Image();
    img.src = src;
    try {
      await img.decode();
    } catch (error) {
      throw new Error(`Failed to load sprite: ${src}`, { cause: error });
    }
    return img;
  };

  const spriteEntries = Object.entries(spritesToLoadMap) as [
    SpriteName,
    (typeof spritesToLoadMap)[SpriteName],
  ][];

  for (const [spriteName, states] of spriteEntries) {
    const stateEntries = Object.entries(states) as [SpriteState, string[]][];

    for (const [stateName, fileNames] of stateEntries) {
      for (const fileName of fileNames) {
        const image = await loadImage(
          `/assets/sprites/${spriteName}/${fileName}.png`,
        );

        spritesStorage[spriteName] ??= {};
        spritesStorage[spriteName][stateName] ??= {};
        spritesStorage[spriteName][stateName][fileName] = image;
      }
    }
  }
  await Promise.all(promiseList);

  return spritesStorage as LoadedSprites;
};

const moveEntity = (
  entity: Entity,
  dt: number,
  velocityX: number,
  velocityY: number,
) => {
  const { speed, hitbox } = ENTITY_DEFS["beaver"];

  const magnitude = Math.sqrt(velocityX ** 2 + velocityY ** 2);

  if (magnitude > 0) {
    velocityX /= magnitude;
    velocityY /= magnitude;
  }

  entity.x += velocityX * speed * dt;
  entity.y += velocityY * speed * dt;

  const maxX = world.sizeInPx.width - hitbox.offsetX - hitbox.width;
  const maxY = world.sizeInPx.height - hitbox.offsetY - hitbox.height;
  const minX = -hitbox.offsetX;
  const minY = -hitbox.offsetY;
  entity.x = clamp(entity.x, minX, maxX);
  entity.y = clamp(entity.y, minY, maxY);
};

const update = (ctx: CanvasRenderingContext2D) => {
  if (!dt || !ctx) return;
  let velocityX = 0;
  let velocityY = 0;

  if (wasActionMade("moveUp")) velocityY -= 1;
  if (wasActionMade("moveDown")) velocityY += 1;
  if (wasActionMade("moveLeft")) velocityX -= 1;
  if (wasActionMade("moveRight")) velocityX += 1;

  moveEntity(player, dt, velocityX, velocityY);

  const checkForOvershoot = () => {
    const hitbox = ENTITY_DEFS[player.type].hitbox;
    const minX = world.deadzone.x;
    const maxX = world.deadzone.width + world.deadzone.x;
    const minY = world.deadzone.y;
    const maxY = world.deadzone.height + world.deadzone.y;

    //const rightEdge = deadzone.x + deadzone.width;
    

    if (
      player.x + hitbox.offsetX < minX ||
      player.x + hitbox.width + hitbox.offsetX > maxX
    ) {
      const xLeftOvershoot = player.x + hitbox.offsetX - world.deadzone.x 
      const xRightOvershoot = 100 + hitbox.width - world.deadzone.width + world.deadzone.x;
      console.log("chyba wyjebalo z lewej x o: ", xLeftOvershoot);
      console.log("chyba wyjebalo z prawej x o: ", xRightOvershoot);
    }
    if (
      player.y + hitbox.offsetY < minY ||
      player.y + hitbox.height + hitbox.offsetY > maxY
    ) {
      const yOvershoot = player.y  - maxY;

      console.log("chyba wyjebalo y o: ", yOvershoot);
    }

    const offsetX = player.x - camera.x
    const offsetY = player.y - camera.y;
    const overshootX = offsetX - clamp(offsetX, -world.deadzone.width, world.deadzone.width)
    const overshootY = offsetY - clamp(offsetY, -world.deadzone.width, world.deadzone.height)
    camera.x += overshootX
    camera.y += overshootY
  };

  checkForOvershoot();
};

const step = (timestamp: number) => {
  if (!isGameRunning || !ctx) return;

  if (lastTimeStamp == null) lastTimeStamp = timestamp;

  dt = (timestamp - lastTimeStamp) / 1000;
  dt = Math.min(dt, 0.05);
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

  // debug grid
  for (let i = 0; i < world.sizeInTiles.width; i++) {
    const x = TILE_SIZE * i + 0.5;

    for (let j = 0; j < world.sizeInTiles.height; j++) {
      const y = TILE_SIZE * j + 0.5;

      ctx.strokeRect(x, y, TILE_SIZE, TILE_SIZE);
    }
  }

  // beaver loading
  ctx.drawImage(
    loadedSprites[player.type]["idle"]["beaver-idle-right"],
    Math.round(player.x),
    Math.round(player.y),
  );

  // debug hitbox
  const { hitbox } = ENTITY_DEFS["beaver"];
  ctx.strokeStyle = "red";
  ctx.strokeRect(
    Math.round(player.x) + hitbox.offsetX,
    Math.round(player.y) + hitbox.offsetY,
    hitbox.width,
    hitbox.height,
  );

  ctx.strokeRect(world.deadzone.x, world.deadzone.y, world.deadzone.width, world.deadzone.height);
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

  loadedSprites = await loadImages();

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
  if (isGameRunning) return;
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
