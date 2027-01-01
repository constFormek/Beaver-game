import type { spritesToLoad, terrainSheetsToLoad } from "./images";

export type SpritesToLoad = Record<string, string>;
export type LoadedSprites = Record<imageIdentifiers, HTMLImageElement>;
export type imageIdentifiers = keyof typeof spritesToLoad;

export type TerrainSheetName = keyof typeof terrainSheetsToLoad;
export type LoadedTerrainSheets = Record<TerrainSheetName, HTMLImageElement>
