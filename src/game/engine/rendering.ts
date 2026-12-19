import { TERRAIN, TILE_SIZE } from "../constants";
import { ENTITY_DEFS, SPRITE_DEFS, TILE_DEFS } from "../entities/definitions";
import type { Entity, EntityDef, SpriteDef } from "../types";
import { world } from "../world";
import { loadedSprites, loadedTiles } from "./assets";
import { getInteractionZone } from "./interactions";

export const getSortY = (entity: Entity) => {
  const { hitbox, scale } = ENTITY_DEFS[entity.id];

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
  const entityDef: EntityDef = ENTITY_DEFS[entity.id];
  const spriteDef: SpriteDef = SPRITE_DEFS[entity.id];
  const { hitbox, scale, interactions } = entityDef;
  const { frame, directions } = spriteDef;
  ctx.beginPath();

  /* shadow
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
  //shadow */

  const img = loadedSprites[`${entity.id}.${entity.state}`];
  const dh =
    directions && entity.facingDirection
      ? directions[entity.facingDirection]
      : 0;
  ctx.drawImage(
    img,
    entity.frameIndex * frame.width,
    dh * frame.height,
    frame.width,
    frame.height,
    entity.x,
    entity.y,
    frame.width * scale,
    frame.height * scale,
  );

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

  if (drawInteractionZone && interactions) {
    ctx.strokeStyle = "green";
    const rectangle = getInteractionZone(entity);
    const width = rectangle.right - rectangle.left;
    const height = rectangle.bottom - rectangle.top;
    ctx.strokeRect(rectangle.left, rectangle.top, width, height);
    ctx.strokeStyle = "#000";
  }
};

export const generateVariations = () => {
  const terrainIds = Object.values(TERRAIN);

  for (const terrainId of terrainIds) {
    const { dimensions, variations } = TILE_DEFS[terrainId];

    // Calculate region size
    const regionWidth = dimensions.width / TILE_SIZE;
    const regionHeight = dimensions.height / TILE_SIZE;
    // Calculate map dimensions
    const variationWidth = Math.ceil(world.sizeInTiles.width / regionWidth);
    const variationHeight = Math.ceil(world.sizeInTiles.height / regionHeight);
    // Populate variation map
    const variationMap: number[][] = [];
    for (let i = 0; i < variationHeight; i++) {
      const row: number[] = [];

      for (let j = 0; j < variationWidth; j++) {
        const randVariation = Math.floor(Math.random() * variations);
        row[j] = randVariation;
      }
      variationMap.push(row);
    }
    world.variationsMap[terrainId] = variationMap;
  }
};

export const renderWorld = (ctx: CanvasRenderingContext2D) => {
  for (let row = 0; row < world.sizeInTiles.height; row++) {
    for (let col = 0; col < world.sizeInTiles.width; col++) {
      const terrainId = world.tiles[row][col];
      const { dimensions } = TILE_DEFS[terrainId];

      const regionWidth = dimensions.width / TILE_SIZE;
      const regionHeight = dimensions.height / TILE_SIZE;
      const regionX = Math.floor(col / regionWidth);
      const regionY = Math.floor(row / regionHeight);

      const variationToDraw = world.variationsMap[terrainId][regionY][regionX];

      const localX = col % regionWidth;
      const localY = row % regionHeight;

      const variationOffsetY = variationToDraw * dimensions.height;
      const localOffsetY = localY * TILE_SIZE;

      const sy = localOffsetY + variationOffsetY;
      const sx = localX * TILE_SIZE;
      const img = loadedTiles[terrainId];

      ctx.drawImage(
        img,
        sx,
        sy,
        TILE_SIZE,
        TILE_SIZE,
        col * TILE_SIZE,
        row * TILE_SIZE,
        TILE_SIZE,
        TILE_SIZE,
      );
    }
  }
};
