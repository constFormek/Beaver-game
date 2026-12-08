import { ENTITY_DEFS } from "../entities/definitions";
import { entities } from "../state";
import type { Entity, EntityDef } from "../types";

export const pickUpItem = (actor: Entity, target: Entity) => {
    console.log("picking up works")
  const definition: EntityDef = ENTITY_DEFS[target.type];
  const { resourceType } = definition;

  if (actor.resources && resourceType) {
    // only for now since i cant make the disctinction from the entities that can pickup items
    actor.resources[resourceType] += 1;
    const indexToRemove = entities.findIndex((entity) => entity === target);
    entities.splice(indexToRemove, 1);
    console.log("actors wood count: ", actor.resources.wood)
  }
};
