import type { Directions, SpriteDef } from "./types";

const animalRows = {
  down: 0,
  up: 1,
  left: 2,
  right: 3,
} satisfies Directions;

export const ANIMAL_SPRITES = {
  beaver: {
    type: "animated",
    frame: { width: 32, height: 32 },
    directions: animalRows,
    animations: {
      idle: { frames: 4, fps: 4, imageId: "beaver.idle" },
      walk: { frames: 4, fps: 8, imageId: "beaver.walk" },
      //swim: { frames: 4, fps: 6, imageId: "beaver.swim" },
      //tailSlap: { frames: 3, fps: 10, imageId: "beaver.tailSlap", loop: false },
    },
  },
  wolf: {
    type: "animated",
    frame: { width: 32, height: 32 },
    directions: animalRows,
    animations: {
      idle: { frames: 4, fps: 4, imageId: "wolf.idle" },
      walk: { frames: 4, fps: 8, imageId: "wolf.walk" },
      run: { frames: 4, fps: 12, imageId: "wolf.run" },
      death: { frames: 6, fps: 8, imageId: "wolf.die", loop: false },
      attack: { frames: 3, fps: 10, imageId: "wolf.attack", loop: false },
    },
  },
} satisfies Record<string, SpriteDef>;
