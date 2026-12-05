import type { spritesToLoadMap } from "./state";

export type Size = {
  width: number;
  height: number;
};

export interface Camera {
  x: number;
  y: number;
}

export interface Player {
  x: number;
  y: number;
  sprite: SpriteName;
  direction: "beaver-idle-down" | "beaver-idle-up" | "beaver-idle-right" | "beaver-idle-left"
}
export interface World {
  sizeInTiles: Size;
}


// sprites
export type SpritesStorage = Partial<
  Record<
    SpriteName,
    Partial<Record<SpriteState, Record<string, HTMLImageElement>>>
  >
>;

export type LoadedSprites = Record<
  SpriteName,
  Record<SpriteState, Record<string, HTMLImageElement>>
>;

export type SpriteToLoad = Record<string, { idle: string[]; walk: string[] }>;

export type SpriteName = keyof typeof spritesToLoadMap;
export type SpriteState = keyof (typeof spritesToLoadMap)[SpriteName];
