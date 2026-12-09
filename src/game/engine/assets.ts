import type {
  LoadedSprites,
  SpriteName,
  SpritesStorage,
  SpriteState,
  SpriteToLoad,
  TilesToLoad,
} from "../types";

export let loadedSprites: LoadedSprites;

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
  0: ["grass-"],
  1: ["water-1"],
} as const satisfies TilesToLoad;

export const initializeAssets = async () => {
  loadedSprites = await loadImages();
};

export const loadImages = async () => {
  const promiseList: Promise<void>[] = [];
  const spritesStorage: SpritesStorage = {};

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
  await Promise.all(promiseList);

  return spritesStorage as LoadedSprites;
};
