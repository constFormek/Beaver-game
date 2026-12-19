import { entities } from "../state";
import type { Entity } from "../types";

let pressesCount = 0;
let timeSinceLastPress = 0;
let harvestingTarget: Entity | null = null;
const requiredPresses = 5;
const maxPressIntervalInSeconds = 0.6;

export const harvestTree = (actor: Entity, target: Entity) => {
  if (harvestingTarget !== target) {
    harvestingTarget = target;
    pressesCount = 0;
  }

  timeSinceLastPress = 0;
  pressesCount += 1;

  if (pressesCount === requiredPresses) {
    target.id = "trunk";

    const branch: Entity = {
      id: "branch",
      x: target.x - 50,
      y: target.y,
      state: "idle",
      frameIndex: 0,
      elapsedTime: 0,
    };

    entities.push(branch);

    resetHarvesting();
  }
}


export const updateHarvesting = (dt: number) => {
  if (!harvestingTarget) return;

  timeSinceLastPress += dt;

  if (timeSinceLastPress > maxPressIntervalInSeconds) resetHarvesting();
};

export const resetHarvesting = () => {
  harvestingTarget = null;
  pressesCount = 0;
  timeSinceLastPress = 0;
};
