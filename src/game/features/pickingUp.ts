import { ENTITY_DEFS } from "../entities/definitions";
import { entities, playersResources } from "../state";
import type { Entity, EntityDef, Resource } from "../types";

export const pickUpItem = (actor: Entity, target: Entity) => {
  const definition: EntityDef = ENTITY_DEFS[target.id];
  const { resourcesDropped } = definition;

  if (resourcesDropped) {
    const resourcesEntries = Object.entries(resourcesDropped) as [
      Resource,
      number,
    ][];

    for (const [resourceName, resourceCount] of resourcesEntries) {
      playersResources[resourceName] += resourceCount;
    }

    const indexToRemove = entities.findIndex((entity) => entity === target);
    entities.splice(indexToRemove, 1);
    
    console.log("players resources count: ", playersResources);
  }
};
