import { TERRAIN } from "../constants";
import type { TileDef } from "../types";
import type { TerrainId } from "../world/types";

import type { EntityDef } from "./types";

type DamDef = EntityDef & {
  maxDurability: number;
};

const damDef = {
  sprite: "dam",
  maxDurability: 100,
  scale: 1,
  solid: true,
  hitbox: { offsetX: 10, offsetY: 18, width: 13, height: 10 },
  interactions: {
    repair: {
      requiredAmount: 1,
      requiredItem: "branch",
      durabilityRestored: 20,
    },
  },
} satisfies DamDef;

export const ENTITY_DEFS = {
  beaver: {
    sprite: "beaver",
    hitbox: { offsetX: 10, offsetY: 18, width: 13, height: 10 },
    scale: 1,
    solid: true,
    speed: 100,
  },
  wolf: {
    sprite: "wolf",
    hitbox: { offsetX: 10, offsetY: 18, width: 10, height: 8 },
    scale: 1,
    solid: true,
    combat: {
      maxHealth: 150,
      attackDamage: 20,
    }
  },
  tree: {
    sprite: "tree",
    hitbox: { offsetX: 28, offsetY: 50, width: 7, height: 14 },
    scale: 1,
    solid: true,
    interactions: {
      harvest: {
        transformsInto: "trunk",
        requiredPresses: 5,
        drop: "branch",
      },
    },
  },
  trunk: {
    sprite: "trunk",
    hitbox: { offsetX: 2, offsetY: 34, width: 24, height: 10 },
    scale: 1,
    solid: true,
  },
  branch: {
    sprite: "branch",
    hitbox: { offsetX: 2, offsetY: 5, width: 5, height: 5 },
    scale: 1,
    interactions: {
      pickUp: {
        resourceType: "sticks",
        amount: 1,
      },
    },
  },
  berries: {
    sprite: "berries",
    hitbox: { offsetX: 2, offsetY: 5, width: 5, height: 5 },
    scale: 1,
    interactions: {
      pickUp: {
        resourceType: "food",
        amount: 5,
      },
    },
  },
  bush: {
    sprite: "bush",
    hitbox: { offsetX: 1, offsetY: 1, width: 5, height: 5 },
    scale: 1,
    solid: true,
  },
  dam: damDef,
  berryBush: {
    sprite: "berryBush",
    hitbox: { offsetX: 1, offsetY: 1, width: 5, height: 5 },
    scale: 1,
    solid: true,
    interactions: {
      harvest: {
        transformsInto: "bush",
        requiredPresses: 5,
        drop: "berries",
      },
    },
  },
} satisfies Record<string, EntityDef>;

export type EntityKind = keyof typeof ENTITY_DEFS;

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
      width: 32,
      height: 32,
    },
    animationFrames: 1,
  },
  [TERRAIN.sand]: {
    variations: 1,
    dimensions: {
      width: 32,
      height: 32,
    },
    animationFrames: 1,
  },
  [TERRAIN.mud]: {
    variations: 1,
    dimensions: {
      width: 32,
      height: 32,
    },
    animationFrames: 1,
  },
} satisfies Record<TerrainId, TileDef>;
