import { TERRAIN } from "../constants";
import type { Bit, TerrainId } from "./types";
import { world } from "./world";

export const getTerrainMask = (
  topLeft: Bit,
  topRight: Bit,
  bottomLeft: Bit,
  bottomRight: Bit,
) => {
  return (topLeft << 3) | (topRight << 2) | (bottomLeft << 1) | bottomRight; // this is crazy
};

export const MASK_BY_TILE_INDEX = [
  0b1101, 0b1010, 0b0100, 0b1100, 0b0110, 0b1000, 0b0000, 0b0001, 0b1011,
  0b0011, 0b0010, 0b0101, 0b1111, 0b1110, 0b1001, 0b0111,
];

export const DUAL_GRID_LOOKUP: number[] = [];

MASK_BY_TILE_INDEX.forEach((mask, tileIndex) => {
  DUAL_GRID_LOOKUP[mask] = tileIndex;
});
export const getTerrainAt = (row: number, col: number): TerrainId => {
  return world.tiles[row]?.[col] ?? TERRAIN.grass;
};

export const isLand = (terrain: TerrainId): Bit => {
  return TERRAIN.water === terrain ? 0 : 1;
};

export const isSandOrMud = (terrain: TerrainId): Bit => {
  return TERRAIN.sand === terrain || TERRAIN.mud === terrain ? 1 : 0;
};

export const isMud = (terrain: TerrainId): Bit => {
  return TERRAIN.mud === terrain ? 1 : 0;
};


