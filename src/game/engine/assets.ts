import type {
  LoadedSprites,
  LoadedTiles,
  SpriteName,
  SpritesStorage,
  SpriteState,
  SpriteToLoad,
  TileId,
  TilesStorage,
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
  const tilesStorage: TilesStorage = {};

  const tileEntries = Object.entries(tilesToLoadMap) as [string, string[]][];

  for (const [id, fileNames] of tileEntries) {
    const tileId = Number(id) as TileId;
    tilesStorage[tileId] ??= {};

    for (const fileName of fileNames) {
      const image = await loadImage(
        `/assets/tiles/${fileName}.png`
      )

      tilesStorage[tileId][fileName] = image;
    }
  }

  return tilesStorage as LoadedTiles;
};
export const loadImages = async () => {
  const spritesStorage: SpritesStorage = {};

  const spriteEntries = Object.entries(spritesToLoadMap) as [
    SpriteName,
    (typeof spritesToLoadMap)[SpriteName],
  ][];

  for (const [spriteName, states] of spriteEntries) {
    const stateEntries = Object.entries(states) as [SpriteState, string[]][];

    for (const [stateName, fileNames] of stateEntries) {
      for (const fileName of fileNames) {
        const image = await loadImage(
          `/assets/sprites/${spriteName}/${fileName}.png`,
        );

        spritesStorage[spriteName] ??= {};
        spritesStorage[spriteName][stateName] ??= {};
        spritesStorage[spriteName][stateName][fileName] = image;
      }
    }
  }

  return spritesStorage as LoadedSprites;
};

export const spritesToLoadMap = {
  beaver: {
    idle: [
      "beaver-idle-up",
      "beaver-idle-down",
      "beaver-idle-right",
      "beaver-idle-left",
    ],
    animate: [],
  },
  tree: {
    idle: ["tree-idle"],
    animate: [],
  },
  branch: {
    idle: ["branch-idle"],
    animate: [],
  },
  trunk: {
    idle: ["trunk-idle"],
    animate: [],
  },
} as const satisfies SpriteToLoad;

export const tilesToLoadMap = {
  0: ["water-2"],
  1: ["water-1"],
} as const satisfies TilesToLoad;
