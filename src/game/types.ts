import type { spritesToLoadMap, tilesToLoadMap } from "./engine/assets";
import type { keyBinding } from "./engine/controls";
import type { interactions } from "./engine/interactions";
import type { ENTITY_DEFS } from "./entities/definitions";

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
  direction:
    | "beaver-idle-down"
    | "beaver-idle-up"
    | "beaver-idle-right"
    | "beaver-idle-left";
}
export interface World {
  sizeInTiles: Size;
  sizeInPx: Size;
  camera: Camera;
  tiles: TileId[][];
}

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
export type SpriteToLoad = Record<
  string,
  { idle: string[]; animate: string[] }
>;
export type SpriteName = keyof typeof spritesToLoadMap;
export type SpriteState = keyof (typeof spritesToLoadMap)[SpriteName];

export type EntityDef = {
  sprite: SpriteName;
  hitbox: Hitbox;
  scale: number;
  solid?: boolean;
  speed?: number;
  shadow?: Shadow;
  interaction?: InteractionType;
  resourceType?: Resource;
};
export type Entity = {
  type: keyof typeof ENTITY_DEFS;
  x: number;
  y: number;
  facingDirection?: "up" | "down" | "left" | "right";
  resources?: {
    food: number;
    wood: number;
  };
};

export type TilesStorage = Partial<
  Record<TileId, Record<string, HTMLImageElement>>
>;
export type LoadedTiles = Record<TileId, Record<string, HTMLImageElement>>;
export type TilesToLoad = Record<number, string[]>;
export type TileId = keyof typeof tilesToLoadMap;
export type TileDef = {
  sprite: TileId;
  solid?: boolean;
  speedMultiplier?: number;
};

export type Hitbox = {
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
};

export type RectangleEdges = {
  left: number;
  right: number;
  top: number;
  bottom: number;
};

export type Shadow = { radiusX: number; radiusY: number; offsetY: number };

export type Resource = "food" | "wood";
export type InputAction = keyof typeof keyBinding;
export type InteractionType = keyof typeof interactions;
