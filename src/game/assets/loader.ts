import { spritesToLoad, terrainSheetsToLoad } from "./images";
import type { LoadedSprites, LoadedTerrainSheets } from "./types";

export let loadedSprites: LoadedSprites;
export let loadedTerrainSheets: LoadedTerrainSheets;
export let reflectionsSpritesheet: HTMLImageElement;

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
  reflectionsSpritesheet = await loadImage(
    "assets/terrain/water-reflection.png",
  );
  loadedSprites = await loadImages(spritesToLoad);
  loadedTerrainSheets = await loadImages(terrainSheetsToLoad);
};

export const loadImages = async <K extends string>(
  imagesToLoad: Record<K, string>,
) => {
  const imageStorage: Partial<Record<K, HTMLImageElement>> = {};

  const imagesEntries = Object.entries(imagesToLoad) as [K, string][];

  for (const [imageId, fileName] of imagesEntries) {
    const image = await loadImage(fileName);

    imageStorage[imageId] = image;
  }

  return imageStorage as Record<K, HTMLImageElement>;
};
