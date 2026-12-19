import type { Entity, PlayerResources } from "./types";

export const player: Entity = {
  id: "boar",
  x: 100,
  y: 100,
  facingDirection: "right",
  state: "idle",
  controler: "player",
  frameIndex: 0,
  elapsedTime: 0,
};

export const fox: Entity = {
  id: "fox",
  state: "idle",
  controler: "ai",
  x: 200,
  y: 200,
  frameIndex: 0,
  elapsedTime: 0,
};

export const tree: Entity = {
  id: "tree",
  state: "idle",
  x: 250,
  y: 250,
  frameIndex: 0,
  elapsedTime: 0,
};

export const playersResources: PlayerResources = {
  sticks: 0,
  mud: 0,
  food: 0,
};

export const entities: Entity[] = [player, fox, tree];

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
