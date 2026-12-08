import { DEV_MOVING_SPEED } from "../constants";
import type { EntityDef } from "../types";

export const ENTITY_DEFS = {
  beaver: {
    sprite: "beaver",
    speed: DEV_MOVING_SPEED,
    hitbox: { offsetX: 8, offsetY: 28, width: 14, height: 4 },
    shadow: {
      radiusX: 10,
      radiusY: 4,
      offsetY: 0,
    },
    scale: 1,
  },
  tree: {
    sprite: "tree",
    speed: 0,
    hitbox: { offsetX: 13, offsetY: 38, width: 20, height: 10 },
    shadow: {
      radiusX: 30,
      radiusY: 10,
      offsetY: 4,
    },
    scale: 2,
    interactable: true,
    interaction: "harvest"
  },
  branch: {
    sprite: "branch",
    speed: 0,
    hitbox: { offsetX: 4, offsetY: 20, width: 4, height: 4 },
    shadow: {
      radiusX: 10,
      radiusY: 5,
      offsetY: 0,
    },
    scale: 1,
    interactable: true,
    interaction: "pickUp",
    resourceType: "wood",
  },
  trunk: {
    sprite: "trunk",
    speed: 0,
    hitbox: { offsetX: 13, offsetY: 38, width: 20, height: 10 },
    shadow: {
      radiusX: 30,
      radiusY: 10,
      offsetY: 4,
    },
    scale: 2,
  },
} satisfies Record<string, EntityDef>;
