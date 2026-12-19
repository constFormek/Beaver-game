import { TERRAIN } from "../constants";
import type {
  EntityDef,
  SpriteDef,
  SpriteNames,
  TerrainId,
  TileDef,
} from "../types";

// HARDCODED DATA DECIDING HOW AN ENTITY SHOULD LOOK LIKE (all tress, foxes, etc.)
export const SPRITE_DEFS = {
  boar: {
    directions: {
      down: 0,
      up: 1,
      left: 2,
      right: 3,
    },
    frame: {
      width: 32,
      height: 32,
    },
    animations: {
      idle: {
        fps: 4,
        frames: 4,
        imageId: "boar.idle",
      },
      walk: {
        fps: 8,
        frames: 4,
        imageId: "boar.walk",
      },
    },
  },
  fox: {
    frame: {
      width: 32,
      height: 32,
    },
    animations: {
      idle: {
        fps: 6,
        frames: 4,
        imageId: "fox.idle",
      },
    },
  },
  tree: {
    frame: {
      width: 32,
      height: 64,
    },
    animations: {
      idle: {
        fps: 0,
        frames: 0,
        imageId: "tree.idle",
      },
    },
  },
  trunk: {
    frame: {
      width: 32,
      height: 96,
    },
    animations: {
      idle: {
        fps: 0,
        frames: 0,
        imageId: "trunk.idle",
      },
    },
  },
  branch: {
    frame: {
      width: 16,
      height: 16,
    },
    animations: {
      idle: {
        fps: 0,
        frames: 0,
        imageId: "branch.idle",
      },
    },
  },
} satisfies Record<SpriteNames, SpriteDef>;

// HARDCODED DATA DECIDING HOW EACH CHARACTER SHOULD REACT TO THE WORLD (all trees, foxes)
export const ENTITY_DEFS = {
  boar: {
    hitbox: { offsetX: 10, offsetY: 18, width: 13, height: 10 },
    scale: 1,
    solid: true,
    speed: 100,
  },
  fox: {
    hitbox: { offsetX: 10, offsetY: 18, width: 10, height: 8 },
    scale: 1,
    solid: true,
  },
  tree: {
    hitbox: { offsetX: 2, offsetY: 34, width: 24, height: 10 },
    scale: 2,
    solid: true,
    interactions: ["harvest"],
  },
  trunk: {
    hitbox: { offsetX: 2, offsetY: 34, width: 24, height: 10 },
    scale: 1,
    solid: true,
  },
  branch: {
    hitbox: { offsetX: 2, offsetY: 5, width: 5, height: 5 },
    scale: 1,
    interactions: ["pickUp"],
    resourcesDropped: {
      sticks: 1,
    },
  },
} satisfies Record<string, EntityDef>;

export const TILE_DEFS = {
  [TERRAIN.grass]: {
    variations: 1,
    dimensions: {
      width: 32,
      height: 32,
    },
    animationFrames: 1,
  },
  [TERRAIN.water]: {
    variations: 2,
    dimensions: {
      width: 64,
      height: 64,
    },
    animationFrames: 1,
  },
} satisfies Record<TerrainId, TileDef>;
