import { ENTITY_DEFS } from "../entities/definitions";
import type { Entity, EntityDef } from "../types";
import { loadedSprites } from "./assets";
import { getInteractionZone } from "./interactions";

export const getSortY = (entity: Entity) => {
  const { hitbox, scale } = ENTITY_DEFS[entity.type];

  return entity.y + (hitbox.offsetY + hitbox.height / 2) * scale;
};

export const renderEntity = ({
  ctx,
  entity,
  drawHitbox,
  drawInteractionZone,
}: {
  ctx: CanvasRenderingContext2D;
  entity: Entity;
  drawHitbox?: boolean;
  drawInteractionZone?: boolean;
}) => {
  const definition: EntityDef = ENTITY_DEFS[entity.type];
  const { hitbox, shadow, scale, sprite, interaction } = definition;
  ctx.beginPath();

  // shadow
  if (shadow) {
    ctx.ellipse(
      entity.x + (hitbox.offsetX + hitbox.width / 2) * scale,
      entity.y + (hitbox.offsetY + hitbox.height / 2 + shadow.offsetY) * scale,
      shadow.radiusX,
      shadow.radiusY,
      0,
      0,
      Math.PI * 2,
    );
  }

  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.fill();
  //shadow

  const directionSuffix = entity.facingDirection
    ? `-${entity.facingDirection}`
    : "";

  const img = loadedSprites[sprite]["idle"][`${sprite}-idle${directionSuffix}`];

  ctx.drawImage(img, entity.x, entity.y, img.width * scale, img.height * scale);

  if (drawHitbox) {
    ctx.strokeStyle = "red";
    ctx.strokeRect(
      entity.x + hitbox.offsetX * scale,
      entity.y + hitbox.offsetY * scale,
      hitbox.width * scale,
      hitbox.height * scale,
    );

    ctx.strokeStyle = "#000";
  }

  if (drawInteractionZone && interaction) {
    ctx.strokeStyle = "green";
    const rectangle = getInteractionZone(entity);
    const width = rectangle.right - rectangle.left;
    const height = rectangle.bottom - rectangle.top;
    ctx.strokeRect(rectangle.left, rectangle.top, width, height);
    ctx.strokeStyle = "#000";
  }
};
