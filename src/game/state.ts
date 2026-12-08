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
  },
  trunk: {
    idle: ["trunk-idle-up"],
    walk: [],
  },
} as const satisfies SpriteToLoad;

export const player: Entity = {
  type: "beaver",
  x: 100,
  y: 100,
  facingDirection: "right",
  resources: {
    wood: 0,
    food: 0,
  }
};

export const tree: Entity = {
  type: "tree",
  x: 200,
  y: 200,
  facingDirection: "up",
};

export const tree2: Entity = {
  type: "tree",
  x: 248,
  y: 200,
  facingDirection: "up",
};

export const tree3: Entity = {
  type: "tree",
  x: 224,
  y: 248,
  facingDirection: "up",
};

export const branch: Entity = {
  type: "branch",
  x: 100,
  y: 100,
  facingDirection: "up",
};

export const trunk: Entity = {
  type: "trunk",
  x: 258,
  y: 200,
  facingDirection: "up",
};

export const entities: Entity[] = [player, tree, branch, trunk, tree2, tree3];

export const viewport = {
  canvasScale: 1,
  internalSize: {
    width: 0,
    height: 0,
  },
};

export const interactionState: {
  target: Entity | null;
} = {
  target: null,
};

