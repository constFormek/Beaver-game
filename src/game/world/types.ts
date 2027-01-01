import type { TERRAIN } from "../constants";
import type { SpriteName } from "../sprite-defs";
import type { Camera, Size } from "../types";

export interface World {
  sizeInTiles: Size;
  sizeInPx: Size;
  camera: Camera;
  tiles: TerrainId[][];
  decorations: DecorationInstance[];
  waterReflections: number[][];
}
export type TerrainId = (typeof TERRAIN)[keyof typeof TERRAIN];

export type DecorationInstance = {
  x: number;
  y: number;
  variantIndex: number;
  sprite: SpriteName;
};

export type Bit = 0 | 1;
