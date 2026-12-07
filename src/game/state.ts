import type { Entity, SpriteToLoad } from "./types";

export const spritesToLoadMap = {
  beaver: {
    idle: [
      "beaver-idle-up",
      "beaver-idle-down",
      "beaver-idle-right",
      "beaver-idle-left",
    ],
    walk: [],
  },
  tree: {
    idle: ["tree-idle-up"],
    walk: [],
  },
  branch: {
    idle: ["branch-idle-up"],
    walk: [],
  }
  // include more sprites later
} as const satisfies SpriteToLoad;

export const player: Entity = {
  type: "beaver",
  x: 100,
  y: 100,
  facingDirection: "right",
};

export const tree: Entity = {
  type: "tree",
  x: 200,
  y: 200,
  facingDirection: "up",
};

export const branch: Entity = {
  type: "branch",
  x: 100,
  y: 100,
  facingDirection: "up"
}

export const entities: Entity[] = [
  player, tree, branch
]