import type { ENTITY_DEFS } from "./entities/definitions";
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
  sizeInPx: Size
  camera: Camera;
  deadzone: {
    x: number;
    y: number,
    width: number,
    height: number
  }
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


export type Hitbox = { offsetX: number; offsetY: number; width: number; height: number };

export type EntityDef = {
  sprite: SpriteName;
  speed: number;
  hitbox: Hitbox;
};

export type Entity = {
  type: keyof typeof ENTITY_DEFS; // "beaver", looks up the definition
  x: number;
  y: number;
  facing: "up" | "down" | "left" | "right";
};
