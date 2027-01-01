import { loadedTerrainSheets, reflectionsSpritesheet } from "../assets/loader";
import { TILE_SIZE } from "../constants";

import {
  DUAL_GRID_LOOKUP,
  getTerrainAt,
  getTerrainMask,
  isLand,
  isMud,
  isSandOrMud,
} from "../world/terrain";
import type { Bit, TerrainId } from "../world/types";
import { world } from "../world/world";
import { renderDecorations } from "./decorations";

export const renderWorld = (ctx: CanvasRenderingContext2D) => {
  renderWater(ctx);
  renderTerrain(ctx);
  renderDecorations(ctx);
};

export const renderWater = (ctx: CanvasRenderingContext2D) => {
  ctx.fillStyle = "#3066d1";
  ctx.fillRect(0, 0, world.sizeInPx.width, world.sizeInPx.height);

  for (let row = 0; row < world.sizeInTiles.height; row++) {
    for (let col = 0; col < world.sizeInTiles.width; col++) {
      const sx = world.waterReflections[col][row] * 32;

      ctx.drawImage(
        reflectionsSpritesheet,
        sx,
        0,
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

export const renderTerrain = (ctx: CanvasRenderingContext2D) => {
  for (let row = -1; row < world.sizeInTiles.height; row++) {
    for (let col = -1; col < world.sizeInTiles.width; col++) {
      const topLeft = getTerrainAt(row, col);
      const topRight = getTerrainAt(row, col + 1);
      const bottomLeft = getTerrainAt(row + 1, col);
      const bottomRight = getTerrainAt(row + 1, col + 1);

      const calculateMask = (toBit: (terrain: TerrainId) => Bit) => {
        return getTerrainMask(
          toBit(topLeft),
          toBit(topRight),
          toBit(bottomLeft),
          toBit(bottomRight),
        );
      };

      const landMask = calculateMask(isLand);
      const sandMask = calculateMask(isSandOrMud);
      const mudMask = calculateMask(isMud);

      const drawLayer = (mask: number, image: HTMLImageElement) => {
        if (mask === 0) return;
        const { sx, sy } = getTileSource(mask);

        ctx.drawImage(
          image,
          sx,
          sy,
          TILE_SIZE,
          TILE_SIZE,
          col * TILE_SIZE + TILE_SIZE / 2,
          row * TILE_SIZE + TILE_SIZE / 2,
          TILE_SIZE,
          TILE_SIZE,
        );
      };

      drawLayer(landMask, loadedTerrainSheets.land);
      drawLayer(sandMask, loadedTerrainSheets.sand);
      drawLayer(mudMask, loadedTerrainSheets.mud);
    }
  }
};

export const generateVariations = () => {
  const variationMap = [];
  for (let i = 0; i < world.sizeInTiles.width; i++) {
    const row: number[] = [];

    for (let j = 0; j < world.sizeInTiles.height; j++) {
      const randVariation = Math.floor(Math.random() * 3);
      row[j] = randVariation;
    }
    variationMap.push(row);
  }
  world.waterReflections = variationMap;
};

export const getTileSource = (mask: number) => {
  const tileIndex = DUAL_GRID_LOOKUP[mask];
  const row = Math.floor(tileIndex / 4);
  const col = tileIndex % 4;
  const sx = col * TILE_SIZE;
  const sy = row * TILE_SIZE;

  return { sx, sy };
};
