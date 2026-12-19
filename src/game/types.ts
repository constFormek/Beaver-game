import { TERRAIN } from "./constants";
import type { spritesToLoad } from "./engine/assets";
import type { keyBinding } from "./engine/controls";
import type { interactionHandlers } from "./engine/interactions";
import type { ENTITY_DEFS } from "./entities/definitions";

export type Size = {
  width: number;
  height: number;
};

export interface Camera {
  x: number;
  y: number;
}

export interface World {
  sizeInTiles: Size;
  sizeInPx: Size;
  camera: Camera;
  tiles: TerrainId[][];
  variationsMap: Record<TerrainId, number[][]>;
}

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
export type InputAction = keyof typeof keyBinding;
export type InteractionType = keyof typeof interactionHandlers;

export type Entity = {
  id: keyof typeof ENTITY_DEFS;
  x: number;
  y: number;
  facingDirection?: "up" | "down" | "left" | "right";
  state: StateType;
  frameIndex: number;
  elapsedTime: number;
  controler?: "ai" | "player";
};

export type ResourceType = Partial<Record<Resource, number>>;
export type PlayerResources = Record<Resource, number>;

export type Resource = "sticks" | "mud" | "food";
// ASSETS AND LOADING
// -------------
// TILES DEFS AND LOADING

export type TilesStorage = Partial<Record<TerrainId, HTMLImageElement>>;
export type LoadedTiles = Record<TerrainId, HTMLImageElement>;
export type TilesToLoad = Record<number, string>;
export type TerrainId = (typeof TERRAIN)[keyof typeof TERRAIN];
export type TileDef = {
  solid?: boolean;
  speedMultiplier?: number;
  variations: number;
  animationFrames: number;
  dimensions: Size;
};

// TILES DEFS AND LOADING
// -------------

export type SpriteDef = {
  directions?: {
    down: number;
    up: number;
    left: number;
    right: number;
  };
  frame: {
    width: number;
    height: number;
  };
  animations: { idle: Animation } & Partial<Record<StateType, Animation>>;
};

export type SpritesToLoad = Record<string, string>;
export type LoadedSprites = Record<imageIdentifiers, HTMLImageElement>;
export type imageIdentifiers = keyof typeof spritesToLoad;

export type Animation = {
  fps: number;
  frames: number;
  imageId: string;
};

export type EntityDef = {
  hitbox: { offsetX: number; offsetY: number; width: number; height: number };
  scale: number;
  solid?: boolean;
  speed?: number;
  interactions?: InteractionType[];
  resourcesDropped?: ResourceType;
};
export type SpriteNames = keyof typeof ENTITY_DEFS;

export type StateType = "idle" | "walk" | "run" | "swim";
