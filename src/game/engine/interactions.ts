import { INTERACTION_RANGE } from "../constants";
import { ENTITY_DEFS } from "../entities/definitions";
import { harvestTree } from "../features/harvesting";
import { pickUpItem } from "../features/pickingUp";
import { entities } from "../state";
import type { Entity, EntityDef, RectangleEdges } from "../types";
import { doesOverlap, getHitbox } from "./collisions";

export const getInteractionZone = (entity: Entity): RectangleEdges => {
  const hitboxEdges = getHitbox(entity);

  return {
    top: hitboxEdges.top - INTERACTION_RANGE,
    bottom: hitboxEdges.bottom + INTERACTION_RANGE,
    right: hitboxEdges.right + INTERACTION_RANGE,
    left: hitboxEdges.left - INTERACTION_RANGE,
  };
};

export const getInteractableObjects = (entity: Entity) => {
  const entitysRectangle = getHitbox(entity);

  const interactableEntities = entities.filter((e) => {
    const definition: EntityDef = ENTITY_DEFS[e.id];
    const { interactions } = definition;
    if (e === entity || !interactions) return false;

    const eRectangle = getInteractionZone(e);
    return doesOverlap(entitysRectangle, eRectangle);
  });

  const sortedElements = interactableEntities.sort((a, b) => {
    const distanceA = getDistanceBetweenEntities(entity, a);
    const distanceB = getDistanceBetweenEntities(entity, b);
    return distanceA - distanceB;
  });

  return sortedElements;
};

export const getHitboxCenter = (entity: Entity) => {
  const hitbox = getHitbox(entity);
  return {
    x: (hitbox.left + hitbox.right) / 2,
    y: (hitbox.top + hitbox.bottom) / 2,
  };
};

export const getDistanceBetweenEntities = (a: Entity, b: Entity) => {
  const aHitboxCenter = getHitboxCenter(a);
  const bHitboxCenter = getHitboxCenter(b);

  return Math.sqrt(
    (aHitboxCenter.x - bHitboxCenter.x) ** 2 +
      (aHitboxCenter.y - bHitboxCenter.y) ** 2,
  );
};

export const interactionHandlers = {
  harvest: harvestTree,
  pickUp: pickUpItem
};
