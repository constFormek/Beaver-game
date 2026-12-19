import { ENTITY_DEFS } from "../entities/definitions";
import { updateHarvesting } from "../features/harvesting";
import { player, entities, interactionState } from "../state";
import type { EntityDef } from "../types";
import { world } from "../world";
import { animateEntity } from "./animate";
import { initializeAssets } from "./assets";
import { checkForOvershoot, clampCameraToWorld } from "./camera";
import { isActionHeld, isActionPressed } from "./controls";
import {
  clearPressedKeys,
  handleKeyDown,
  handleKeyUp,
  handleLostFocus,
} from "./input";
import { getInteractableObjects, interactionHandlers } from "./interactions";
import { moveEntity } from "./movement";
import {
  generateVariations,
  getSortY,
  renderEntity,
  renderWorld,
} from "./rendering";
import { destroyViewport, initializeViewport } from "./viewport";

let isGameRunning = false;

let lastTimeStamp: number | null = null;
let lastFrameId: number | null = null;
let dt: number | null = null;

let ctx: CanvasRenderingContext2D | null = null;

const update = (ctx: CanvasRenderingContext2D) => {
  if (!dt || !ctx) return;

  updateWorld(dt);

  interactionState.target = getInteractableObjects(player)[0] ?? null;

  updateHarvesting(dt);
  if (interactionState.target) {
    const definition: EntityDef = ENTITY_DEFS[interactionState.target.id];
    const { interactions } = definition;

    if (interactions) {
      for (const interaction of interactions) {
        if (isActionPressed(interaction)) {
          interactionHandlers[interaction](player, interactionState.target);
          break;
        }
      }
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

  renderWorld(ctx);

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
  generateVariations();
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

const updateWorld = (dt: number) => {
  entities.forEach((entity) => {
    if (entity.controler === "player") {
      const processPlayer = (dt: number) => {
        let velocityX = 0;
        let velocityY = 0;

        player.state = "idle";
        if (isActionHeld("moveUp")) {
          player.state = "walk";
          velocityY -= 1;
        }
        if (isActionHeld("moveDown")) {
          player.state = "walk";
          velocityY += 1;
        }
        if (isActionHeld("moveLeft")) {
          player.state = "walk";
          velocityX -= 1;
        }
        if (isActionHeld("moveRight")) {
          player.state = "walk";
          velocityX += 1;
        }
        moveEntity(player, dt, velocityX, velocityY);
      };
      processPlayer(dt);
    } else if (entity.controler === "ai") {
      // process ai
    }

    animateEntity(entity, dt);
  });
};
