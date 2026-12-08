import { ENTITY_DEFS } from "../entities/definitions";
import { clamp } from "../helpers";
import type { Entity } from "../types";
import { world } from "../world/world";
import { checkCollision } from "./collisions";

export const moveEntity = (
  entity: Entity,
  dt: number,
  velocityX: number,
  velocityY: number,
) => {
  const { speed, hitbox } = ENTITY_DEFS["beaver"];

  const magnitude = Math.sqrt(velocityX ** 2 + velocityY ** 2);

  if (magnitude > 0) {
    velocityX /= magnitude;
    velocityY /= magnitude;
  }

  const xStep = velocityX * speed * dt;
  const yStep = velocityY * speed * dt;
  const maxX = world.sizeInPx.width - hitbox.offsetX - hitbox.width;
  const maxY = world.sizeInPx.height - hitbox.offsetY - hitbox.height;
  const minX = -hitbox.offsetX;
  const minY = -hitbox.offsetY;

  const prevX = entity.x;
  entity.x += xStep;
  entity.x = clamp(entity.x, minX, maxX);

  if (checkCollision(entity)) entity.x = prevX;

  const prevY = entity.y;
  entity.y += yStep;
  entity.y = clamp(entity.y, minY, maxY);

  if (checkCollision(entity)) entity.y = prevY;
};
