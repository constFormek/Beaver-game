import {
  CANVAS_TARGET_H,
  CANVAS_TARGET_W,
  DEADZONE_MARGIN_PERCENTAGE,
  TILE_SIZE,
} from "../constants";
import { ENTITY_DEFS } from "../entities/definitions";
import { clamp } from "../helpers";
import { spritesToLoadMap, player, entities, tree } from "../state";
import type {
  Camera,
  Entity,
  LoadedSprites,
  Size,
  SpriteName,
  SpritesStorage,
  SpriteState,
} from "../types";
import { world } from "../world/world";
import { wasActionMade } from "./controls";
import { handleKeyDown, handleKeyUp, handleLostFocus } from "./input";

//
let canvasScale: number = 1;
let internalSize: Size = {
  width: 1,
  height: 1,
};

// this belongs elsewhere
const doesCollide = (entity: Entity): boolean => {
  return entities.some((entityToCheck) => {
    if (entity === entityToCheck) return false;
    return checkCollision(entity, entityToCheck);
  });
};
const checkCollision = (entityA: Entity, entityB: Entity) => {
  const aHitbox = ENTITY_DEFS[entityA.type].hitbox;
  const bHitbox = ENTITY_DEFS[entityB.type].hitbox;
  const aScale = ENTITY_DEFS[entityA.type].scale;
  const bScale = ENTITY_DEFS[entityB.type].scale;
  const a = {
    left: entityA.x + aHitbox.offsetX * aScale,
    right: entityA.x + aHitbox.offsetX * aScale + aHitbox.width * aScale,
    top: entityA.y + aHitbox.offsetY * aScale,
    bottom: entityA.y + aHitbox.offsetY * aScale + aHitbox.height * aScale,
  };

  const b = {
    left: entityB.x + bHitbox.offsetX * bScale,
    right: entityB.x + bHitbox.offsetX * bScale + bHitbox.width * bScale,
    top: entityB.y + bHitbox.offsetY * bScale,
    bottom: entityB.y + bHitbox.offsetY * bScale + bHitbox.height * bScale,
  };

  const xOverlap = a.right > b.left && b.right > a.left;
  const yOverlap = a.top < b.bottom && b.top < a.bottom;

  return xOverlap && yOverlap;
};

const getSortY = (entity: Entity) => {
  const { hitbox } = ENTITY_DEFS[entity.type];
  const scale = entity.type === "tree" ? 2 : 1;
  return entity.y + (hitbox.offsetY + hitbox.height / 2) * scale;
};

const getDeadzone = (camera: Camera, viewport: Size) => {
  const deadzoneMarginX = viewport.width * (DEADZONE_MARGIN_PERCENTAGE * 0.01);
  const deadzoneMarginY = viewport.height * (DEADZONE_MARGIN_PERCENTAGE * 0.01);
  return {
    x: camera.x + deadzoneMarginX,
    y: camera.y + deadzoneMarginY,
    width: viewport.width - deadzoneMarginX * 2,
    height: viewport.height - deadzoneMarginY * 2,
  };
};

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

  const xStep = velocityX * speed * dt;
  const yStep = velocityY * speed * dt;
  const maxX = world.sizeInPx.width - hitbox.offsetX - hitbox.width;
  const maxY = world.sizeInPx.height - hitbox.offsetY - hitbox.height;
  const minX = -hitbox.offsetX;
  const minY = -hitbox.offsetY;

  const prevX = entity.x;
  entity.x += xStep;
  entity.x = clamp(entity.x, minX, maxX);

  if (doesCollide(entity)) entity.x = prevX;

  const prevY = entity.y;
  entity.y += yStep;
  entity.y = clamp(entity.y, minY, maxY);

  if (doesCollide(entity)) entity.y = prevY;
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
    const deadzone = getDeadzone(world.camera, internalSize);

    const dLeftEdge = deadzone.x;
    const dRightEdge = deadzone.x + deadzone.width;
    const dTopEdge = deadzone.y;
    const dBottomEdge = deadzone.y + deadzone.height;

    const hLeftEdge = player.x + hitbox.offsetX;
    const hRightEdge = player.x + hitbox.offsetX + hitbox.width;
    const hTopEdge = player.y + hitbox.offsetY;
    const hBottomEdge = player.y + hitbox.offsetY + hitbox.height;

    let lOvershoot = 0;
    let rOvershoot = 0;
    let bOvershoot = 0;
    let tOvershoot = 0;

    if (hLeftEdge < dLeftEdge) lOvershoot = hLeftEdge - dLeftEdge;
    else if (hRightEdge > dRightEdge) rOvershoot = hRightEdge - dRightEdge;
    if (hTopEdge < dTopEdge) tOvershoot = hTopEdge - dTopEdge;
    else if (hBottomEdge > dBottomEdge) bOvershoot = hBottomEdge - dBottomEdge;

    const xAxis = lOvershoot + rOvershoot;
    const yAxis = bOvershoot + tOvershoot;

    return {
      xAxis,
      yAxis,
    };
  };

  console.log(checkCollision(player, tree));

  const newCameraPos = checkForOvershoot();
  world.camera.x += newCameraPos.xAxis;
  world.camera.y += newCameraPos.yAxis;

  world.camera.x = clamp(
    world.camera.x,
    0,
    world.sizeInPx.width - internalSize.width,
  );
  world.camera.y = clamp(
    world.camera.y,
    0,
    world.sizeInPx.height - internalSize.height,
  );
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

  ctx.translate(-world.camera.x, -world.camera.y);

  // debug grid
  for (let i = 0; i < world.sizeInTiles.width; i++) {
    const x = TILE_SIZE * i + 0.5;

    for (let j = 0; j < world.sizeInTiles.height; j++) {
      const y = TILE_SIZE * j + 0.5;

      ctx.strokeRect(x, y, TILE_SIZE, TILE_SIZE);
    }
  }
  // debug grid

  const renderEntity = ({
    entity,
    drawHitbox,
    scale = 1,
  }: {
    entity: Entity;
    drawHitbox?: boolean;
    scale?: number;
  }) => {
    const spriteName = ENTITY_DEFS[entity.type].sprite;
    const { hitbox, shadow } = ENTITY_DEFS[entity.type];
    ctx.beginPath();

    // shadow
    ctx.ellipse(
      entity.x + (hitbox.offsetX + hitbox.width / 2) * scale,
      entity.y + (hitbox.offsetY + hitbox.height / 2 + shadow.offsetY) * scale,
      shadow.radiusX,
      shadow.radiusY,
      0,
      0,
      Math.PI * 2,
    );

    ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
    ctx.fill();
    //shadow

    const img =
      loadedSprites[spriteName]["idle"][
        `${spriteName}-idle-${entity.facingDirection}`
      ];

    ctx.drawImage(
      img,
      entity.x,
      entity.y,
      img.width * scale,
      img.height * scale,
    );

    if (drawHitbox) {
      ctx.strokeStyle = "red";
      ctx.strokeRect(
        entity.x + hitbox.offsetX * scale,
        entity.y + hitbox.offsetY * scale,
        hitbox.width * scale,
        hitbox.height * scale,
      );

      ctx.strokeStyle = "#000";
    }
  };

  entities.sort((a, b) => getSortY(a) - getSortY(b));

  entities.forEach((entity) => {
    renderEntity({
      entity,
      drawHitbox: true,
      scale: entity.type === "tree" ? 2 : 1,
    });
  });

  const deadzone = getDeadzone(world.camera, internalSize);
  ctx.strokeRect(deadzone.x, deadzone.y, deadzone.width, deadzone.height);
  ctx.restore();
};

const ro = new ResizeObserver((entries) => {
  const entry = entries[0];
  if (!entry || !ctx) return;

  const { width, height } = entry.contentRect;
  const colsCount = width / CANVAS_TARGET_W;
  const rowsCount = height / CANVAS_TARGET_H;
  canvasScale = Math.max(1, Math.floor(Math.min(colsCount, rowsCount)));

  internalSize = {
    width: Math.ceil(width / canvasScale),
    height: Math.ceil(height / canvasScale),
  };

  const displaySize = {
    width: internalSize.width * canvasScale,
    height: internalSize.height * canvasScale,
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
