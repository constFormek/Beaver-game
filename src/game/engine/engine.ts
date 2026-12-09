import { TILE_SIZE } from "../constants";
import { ENTITY_DEFS } from "../entities/definitions";
import { updateHarvesting } from "../features/harvesting";
import { player, entities, interactionState } from "../state";
import type { EntityDef } from "../types";
import { world } from "../world/world";
import { initializeAssets, loadedTiles, tilesToLoadMap } from "./assets";
import { checkForOvershoot, clampCameraToWorld } from "./camera";
import { isActionHeld, isActionPressed } from "./controls";
import {
  clearPressedKeys,
  handleKeyDown,
  handleKeyUp,
  handleLostFocus,
} from "./input";
import { getInteractableObjects, interactions } from "./interactions";
import { moveEntity } from "./movement";
import { getSortY, renderEntity } from "./rendering";
import { destroyViewport, initializeViewport } from "./viewport";

let isGameRunning = false;

let lastTimeStamp: number | null = null;
let lastFrameId: number | null = null;
let dt: number | null = null;

let ctx: CanvasRenderingContext2D | null = null;

const update = (ctx: CanvasRenderingContext2D) => {
  if (!dt || !ctx) return;
  let velocityX = 0;
  let velocityY = 0;

  if (isActionHeld("moveUp")) {
    velocityY -= 1;
  }
  if (isActionHeld("moveDown")) {
    velocityY += 1;
  }
  if (isActionHeld("moveLeft")) {
    velocityX -= 1;
  }
  if (isActionHeld("moveRight")) {
    velocityX += 1;
  }

  moveEntity(player, dt, velocityX, velocityY);

  interactionState.target = getInteractableObjects(player)[0] ?? null;

  updateHarvesting(dt);
  if (interactionState.target) {
    const definition: EntityDef = ENTITY_DEFS[interactionState.target.type];
    const { interaction } = definition;
    if (interaction) {
      if (isActionPressed(interaction))
        interactions[interaction](player, interactionState.target);
    }
  }

  clearPressedKeys();

  const newCameraPos = checkForOvershoot();
  world.camera.x += newCameraPos.xAxis;
  world.camera.y += newCameraPos.yAxis;
  clampCameraToWorld();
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
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.imageSmoothingEnabled = false;
  ctx.save();

  ctx.translate(-Math.round(world.camera.x), -Math.round(world.camera.y));

  for (let i = 0; i < world.tiles.length; i++) {
    const tileY = TILE_SIZE * i;

    for (let j = 0; j < world.tiles[i].length; j++) {
      const tileId = world.tiles[i][j];
      const fileName = tilesToLoadMap[tileId][0];
      const img = loadedTiles[tileId][fileName];

      const tileX = TILE_SIZE * j;
      ctx.drawImage(img, tileX, tileY, TILE_SIZE, TILE_SIZE);
    }
  }

  entities.sort((a, b) => getSortY(a) - getSortY(b));

  entities.forEach((entity) => {
    renderEntity({
      ctx,
      entity,
      drawInteractionZone: entity === interactionState.target,
    });
  });

  ctx.restore();
};

export const initializeGame = async (
  canvas: HTMLCanvasElement,
  wrapper: HTMLDivElement,
): Promise<void> => {
  ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Ctx cannot be null");

  initializeViewport(ctx, wrapper);

  await initializeAssets();

  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);
  window.addEventListener("blur", handleLostFocus);
  document.addEventListener("visibilitychange", handleLostFocus);

  render(ctx);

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
  destroyViewport();

  if (lastFrameId) cancelAnimationFrame(lastFrameId);

  window.removeEventListener("keydown", handleKeyDown);
  window.removeEventListener("keyup", handleKeyUp);
  window.removeEventListener("blur", handleLostFocus);
  document.removeEventListener("visibilitychange", handleLostFocus);
};

export const pause = () => {};
