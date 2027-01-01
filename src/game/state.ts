import { MAXIMUM_HEALTH, MAXIMUM_SATIETY } from "./constants";
import { ENTITY_DEFS } from "./entities/definitions";
import type { AnimatedEntity, Dam, EntityInstance, StaticEntity } from "./entities/types";
import type { PlayerResources, PlayerStats } from "./types";

export const player: AnimatedEntity = {
  kind: "beaver",
  x: 100,
  y: 100,
  facingDirection: "right",
  state: "idle",
  controller: "player",
  frameIndex: 0,
  elapsedTime: 0,
};

export const wolf: AnimatedEntity = {
  kind: "wolf",
  state: "idle",
  controller: "ai",
  x: 200,
  y: 200,
  frameIndex: 0,
  elapsedTime: 0,
  currentHealth: ENTITY_DEFS["wolf"].combat.maxHealth
};

export const tree: StaticEntity = {
  kind: "tree",
  x: 250,
  y: 250,
};

export const tree1: StaticEntity = {
  kind: "tree",
  x: 200,
  y: 215,
};

export const tree2: StaticEntity = {
  kind: "tree",
  x: 320,
  y: 180,
};

export const tree3: StaticEntity = {
  kind: "tree",
  x: 240,
  y: 300,
};

export const tree4: StaticEntity = {
  kind: "tree",
  x: 270,
  y: 180,
};

export const berryBush: StaticEntity = {
  kind: "berryBush",
  x: 45,
  y: 60,
}

export const dam: Dam = {
  kind: "dam",
  durability: 50,
  x: 550,
  y: 150,
};

export const playersResources: PlayerResources = {
  sticks: 0,
  mud: 0,
  food: 10,
};

export const playerStats: PlayerStats = {
  satiety: MAXIMUM_SATIETY,
  health: MAXIMUM_HEALTH,
};

export const entities: EntityInstance[] = [
  player,
  wolf,
  tree,
  tree1,
  tree2,
  tree3,
  tree4,
  berryBush,
  dam,
];

export const viewport = {
  canvasScale: 1,
  internalSize: {
    width: 0,
    height: 0,
  },
};

export const interactionState: {
  target: EntityInstance | null;
} = {
  target: null,
};
