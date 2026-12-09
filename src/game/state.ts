import type { Entity } from "./types";

export const player: Entity = {
  type: "beaver",
  x: 100,
  y: 100,
  facingDirection: "right",
  resources: {
    wood: 0,
    food: 0,
  },
};

export const tree: Entity = {
  type: "tree",
  x: 200,
  y: 200,
};

export const tree2: Entity = {
  type: "tree",
  x: 248,
  y: 200,
};

export const tree3: Entity = {
  type: "tree",
  x: 224,
  y: 248,
};

export const branch: Entity = {
  type: "branch",
  x: 100,
  y: 100,
};

export const trunk: Entity = {
  type: "trunk",
  x: 258,
  y: 200,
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
