import { ENTITY_DEFS } from "../entities/definitions";
import type { EntityDef, EntityInstance } from "../entities/types";
import { entities, playersResources } from "../state";

export const pickUpItem = (_actor: EntityInstance, target: EntityInstance) => {
  const definition: EntityDef = ENTITY_DEFS[target.kind];
  const config = definition.interactions?.pickUp;
  if (!config) return;

  if (config) {
    playersResources[config.resourceType] += config.amount;

    const indexToRemove = entities.findIndex((entity) => entity === target);
    entities.splice(indexToRemove, 1);
  }
};
