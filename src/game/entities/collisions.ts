
import { entities } from "../state";
import type { RectangleEdges } from "../types";
import { ENTITY_DEFS } from "./definitions";
import type { EntityDef, EntityInstance } from "./types";


export const checkCollision = (entity: EntityInstance): boolean => {
  const entityHitbox = getHitbox(entity);

  return entities.some((entityToCheck) => {
    if (entity === entityToCheck) return false;

    const definition: EntityDef = ENTITY_DEFS[entityToCheck.kind];
    const { solid } = definition;

    if (!solid) return false; 
    
    const checkedEntityHitbox = getHitbox(entityToCheck);

    return doesOverlap(entityHitbox, checkedEntityHitbox);
  });
};

export const getHitbox = (entity: EntityInstance) => {
  const { scale, hitbox } = ENTITY_DEFS[entity.kind];
  const edges = {
    left: entity.x + hitbox.offsetX * scale,
    right: entity.x + hitbox.offsetX * scale + hitbox.width * scale,
    top: entity.y + hitbox.offsetY * scale,
    bottom: entity.y + hitbox.offsetY * scale + hitbox.height * scale,
  };

  return edges;
};

export const doesOverlap = (a: RectangleEdges, b: RectangleEdges) => {
  const xOverlap = a.right > b.left && b.right > a.left;
  const yOverlap = a.top < b.bottom && b.top < a.bottom;

  return xOverlap && yOverlap;
};
