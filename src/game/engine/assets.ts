import { TERRAIN } from "../constants";
import type {
  imageIdentifiers,
  LoadedSprites,
  LoadedTiles,
  SpritesToLoad,
  TerrainId,
  TilesToLoad,
} from "../types";

export let loadedSprites: LoadedSprites;

export let loadedTiles: LoadedTiles;

const loadImage = async (src: string) => {
  const img = new Image();
  img.src = src;
  try {
    await img.decode();
  } catch (error) {
    throw new Error(`Failed to load sprite: ${src}`, { cause: error });
  }
  return img;
};

export const initializeAssets = async () => {
  loadedTiles = await loadTiles();
  loadedSprites = await loadImages();
};

export const loadTiles = async () => {
  const tilesStorage: Partial<Record<TerrainId, HTMLImageElement>> = {};

  const terrainIds = Object.values(TERRAIN);

  for (const terrainId of terrainIds) {
    const fileName = tilesToLoadMap[terrainId];
    const image = await loadImage(fileName);

    tilesStorage[terrainId] = image;
  }
  return tilesStorage as LoadedTiles;
};

export const loadImages = async () => {
  const spritesStorage: Partial<Record<imageIdentifiers, HTMLImageElement>> =
    {};

  const imagesEntries = Object.entries(spritesToLoad) as [string, string][];

  for (const [imageId, fileName] of imagesEntries) {
    const image = await loadImage(fileName);

    spritesStorage[imageId] = image;
  }

  return spritesStorage as LoadedSprites;
};

export const spritesToLoad: SpritesToLoad = {
  "fox.idle": "assets/sprites/fox/idle.png",
  "boar.idle": "assets/sprites/boar/idle.png",
  "boar.walk": "assets/sprites/boar/walk.png",
  "tree.idle": "assets/sprites/tree/tree-complete.png",
  "trunk.idle": "assets/sprites/tree/tree-chopped.png",
  "branch.idle": "assets/sprites/branch/branch.png",
} as const;

export const tilesToLoadMap = {
  1: "assets/tiles/grass.png",
  0: "assets/tiles/water.png",
} as const satisfies TilesToLoad;
