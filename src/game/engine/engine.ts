import { ENTITY_DEFS } from "../entities/definitions";
import { updateHarvesting } from "../features/harvesting";
import { clamp } from "../helpers";
import { player, entities, interactionState, wolf } from "../state";
import { animateEntity } from "./animate";
import { checkForOvershoot, clampCameraToWorld } from "./camera";
import { renderExploration } from "../rendering/render";
import { generateVariations } from "../rendering/terrain";
import { destroyViewport, initializeViewport } from "./viewport";
import { world } from "../world/world";
import {
  getInteractableObjects,
  interactionHandlers,
} from "../entities/interactions";
import type {
  AnimatedEntity,
  Dam,
  EntityDef,
  Interaction,
} from "../entities/types";
import { isActionHeld, isActionPressed } from "../input/controls";
import {
  clearPressedKeys,
  handleKeyDown,
  handleKeyUp,
  handleLostFocus,
} from "../input/input";
import { initializeAssets } from "../assets/loader";
import { moveEntity } from "../entities/movement";
import { eatFood, updateSurvival } from "../features/survival";

import { getGameScene } from "./scene";
import { renderCombat } from "../rendering/combat";
import {

  initiateCombat,
  updateCombat,

} from "../features/combat";

let isGameRunning = false;

let lastFrameId: number | null = null;

let ctx: CanvasRenderingContext2D | null = null;



const updateExploration = (dt: number) => {
  updateWorld(dt);
  interactionState.target = getInteractableObjects(player)[0] ?? null;
  updateHarvesting(dt);

  if (isActionPressed("enterCombat")) initiateCombat(wolf, player);

  if (interactionState.target) {
    const definition: EntityDef = ENTITY_DEFS[interactionState.target.kind];
    const { interactions } = definition;

    if (interactions) {
      for (const interaction of Object.keys(interactions) as Interaction[]) {
        if (isActionPressed(interaction)) {
          interactionHandlers[interaction](player, interactionState.target);
          break;
        }
      }
    }
  }

  const newCameraPos = checkForOvershoot();
  world.camera.x += newCameraPos.xAxis;
  world.camera.y += newCameraPos.yAxis;
  clampCameraToWorld();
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
  renderExploration(ctx);
  return;
};

export const startGame = () =>
  //onGameEnd: (endCondition: "win" | "lose") => void,
  {
    if (isGameRunning) return;
    isGameRunning = true;
    let lastTimeStamp: null | number = null;
    const step = (timestamp: number) => {
      if (!isGameRunning || !ctx) return;

      if (lastTimeStamp == null) lastTimeStamp = timestamp;

      let dt = (timestamp - lastTimeStamp) / 1000;
      dt = Math.min(dt, 0.05);
      lastTimeStamp = timestamp;

      const gameScene = getGameScene();
      if (gameScene === "exploration") {
        updateExploration(dt);
        renderExploration(ctx);
      } else {
        updateCombat(dt);
        renderCombat(ctx);
      }
      clearPressedKeys();

      lastFrameId = requestAnimationFrame(step);
    };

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

const processPlayerInput = (dt: number, entity: AnimatedEntity) => {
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
  if (isActionPressed("eat")) eatFood();

  entity.state = velocityX !== 0 || velocityY !== 0 ? "walk" : "idle";
  moveEntity(entity, dt, velocityX, velocityY);
};

const updateDam = (entity: Dam, dt: number) => {
  const deteriorationRate = 1 / 3;
  const maxDurability = ENTITY_DEFS["dam"].maxDurability;

  entity.durability = clamp(
    entity.durability - dt * deteriorationRate,
    0,
    maxDurability,
  );
};

const updateWorld = (dt: number) => {
  updateSurvival(dt);

  entities.forEach((entity) => {
    if (entity.kind === "dam") {
      updateDam(entity, dt);
    }
    if (!("frameIndex" in entity)) return;

    if (entity.controller === "player") {
      processPlayerInput(dt, entity);
    } else if (entity.controller === "ai") {
      // process ai
    }
    animateEntity(entity, dt);
  });
};
