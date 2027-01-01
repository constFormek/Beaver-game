import { loadedSprites } from "../assets/loader";
import { ENTITY_DEFS } from "../entities/definitions";
import { getInteractionZone } from "../entities/interactions";
import type { EntityDef, EntityInstance, Interaction } from "../entities/types";
import { keyBinding } from "../input/controls";
import { getSpriteDef, SPRITE_DEFS, type SpriteDef } from "../sprite-defs";
import { drawKeycap, renderDurabilityBar } from "./ui";

export const renderEntity = ({
  ctx,
  entity,
  isInteractionTarget,
  drawHitbox,
  drawInteractionZone,
  scaleOverride,
  coordinatesOverride,
}: {
  ctx: CanvasRenderingContext2D;
  entity: EntityInstance;
  isInteractionTarget: boolean;
  drawHitbox?: boolean;
  drawInteractionZone?: boolean;
  scaleOverride?: number;
  coordinatesOverride?: {
    x: number;
    y: number;
  };
}) => {
  const entityDef: EntityDef = ENTITY_DEFS[entity.kind];
  const spriteDef: SpriteDef = getSpriteDef(entityDef.sprite);
  const { hitbox, interactions } = entityDef;
  const { frame } = spriteDef;
  const scale = scaleOverride ?? entityDef.scale;
  const { x, y } = coordinatesOverride ?? entity;
  ctx.beginPath();

  let imageId: string;
  let directionRow = 0;
  let frameIndex = 0;

  if (spriteDef.type === "static") {
    imageId = spriteDef.imageId;
  } else {
    if (!("frameIndex" in entity))
      throw new Error(`Missing animation data for ${entity.kind}`);

    imageId = (spriteDef.animations[entity.state] ?? spriteDef.animations.idle)
      .imageId;

    const directions = spriteDef.directions;
    directionRow =
      directions && entity.facingDirection
        ? directions[entity.facingDirection]
        : 0;

    frameIndex = entity.frameIndex;
  }

  const img = loadedSprites[imageId];

  ctx.drawImage(
    img,
    frameIndex * frame.width,
    directionRow * frame.height,
    frame.width,
    frame.height,
    x,
    y,
    frame.width * scale,
    frame.height * scale,
  );

  if (entity.kind === "dam") {
    renderDurabilityBar(ctx, entity);
  }

  if (drawHitbox) {
    ctx.strokeStyle = "red";
    ctx.strokeRect(
      x + hitbox.offsetX * scale,
      y + hitbox.offsetY * scale,
      hitbox.width * scale,
      hitbox.height * scale,
    );

    ctx.strokeStyle = "#000";
  }

  if (drawInteractionZone) {
    ctx.strokeStyle = "green";
    const rectangle = getInteractionZone(entity);
    const width = rectangle.right - rectangle.left;
    const height = rectangle.bottom - rectangle.top;
    ctx.strokeRect(rectangle.left, rectangle.top, width, height);
    ctx.strokeStyle = "#000";
  }

  if (interactions && isInteractionTarget) {
    const [interaction] = Object.keys(interactions) as Interaction[];

    if (!interaction) return;

    const keyCode = keyBinding[interaction][0];
    const entityDef = ENTITY_DEFS[entity.kind];
    const spriteDef = SPRITE_DEFS[entityDef.sprite];

    const { width, height } = SPRITE_DEFS["keycapSmall"].frame;

    const verticalGap = 5;
    const keycapX = Math.round(
      entity.x + (spriteDef.frame.width * entityDef.scale - width) / 2,
    );
    const keycapY = Math.round(entity.y - height - verticalGap);
    drawKeycap(ctx, keyCode, { x: keycapX, y: keycapY });
  }
};

export const getSortY = (entity: EntityInstance) => {
  const { hitbox, scale } = ENTITY_DEFS[entity.kind];

  return entity.y + (hitbox.offsetY + hitbox.height / 2) * scale;
};
