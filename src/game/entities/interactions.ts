import { INTERACTION_RANGE } from "../constants";
import { ENTITY_DEFS } from "../entities/definitions";
import { harvest } from "../features/harvesting";
import { pickUpItem } from "../features/pickingUp";
import { repair } from "../features/repair";
import { entities } from "../state";
import type { RectangleEdges } from "../types";
import { doesOverlap, getHitbox } from "./collisions";
import type { EntityDef, EntityInstance } from "./types";

export const getInteractionZone = (entity: EntityInstance): RectangleEdges => {
  const hitboxEdges = getHitbox(entity);

  return {
    top: hitboxEdges.top - INTERACTION_RANGE,
    bottom: hitboxEdges.bottom + INTERACTION_RANGE,
    right: hitboxEdges.right + INTERACTION_RANGE,
    left: hitboxEdges.left - INTERACTION_RANGE,
  };
};

export const getInteractableObjects = (entity: EntityInstance) => {
  const entitysRectangle = getHitbox(entity);

  const interactableEntities = entities.filter((e) => {
    const definition: EntityDef = ENTITY_DEFS[e.kind];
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

export const getHitboxCenter = (entity: EntityInstance) => {
  const hitbox = getHitbox(entity);
  return {
    x: (hitbox.left + hitbox.right) / 2,
    y: (hitbox.top + hitbox.bottom) / 2,
  };
};

export const getDistanceBetweenEntities = (
  a: EntityInstance,
  b: EntityInstance,
) => {
  const aHitboxCenter = getHitboxCenter(a);
  const bHitboxCenter = getHitboxCenter(b);

  return Math.sqrt(
    (aHitboxCenter.x - bHitboxCenter.x) ** 2 +
      (aHitboxCenter.y - bHitboxCenter.y) ** 2,
  );
};

export const interactionHandlers = {
  harvest: harvest,
  pickUp: pickUpItem,
  repair: repair,
};
