import { ENTITY_DEFS } from "../entities/definitions";
import type { EntityDef, EntityInstance } from "../entities/types";
import { entities } from "../state";

let pressesCount = 0;
let timeSinceLastPress = 0;
let harvestingTarget: EntityInstance | null = null;
const maxPressIntervalInSeconds = 0.6;

export const harvest = (_actor: EntityInstance, target: EntityInstance) => {
  const definition: EntityDef = ENTITY_DEFS[target.kind];
  const config = definition.interactions?.harvest;
  if (!config) return;

  if (harvestingTarget !== target) {
    harvestingTarget = target;
    pressesCount = 0;
  }

  timeSinceLastPress = 0;
  pressesCount += 1;

  if (pressesCount === config.requiredPresses) {
    target.kind = config.transformsInto;

    const dropEntity: EntityInstance = {
      kind: config.drop,
      x: target.x - 50,
      y: target.y,
    };

    entities.push(dropEntity);

    resetHarvesting();
  }
};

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
