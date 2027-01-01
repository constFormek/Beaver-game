import type { SpriteDef } from "./types";

export const ROCK_SPRITES = {
  rock: {
    type: "static",
    frame: { width: 10, height: 7 },
    imageId: "rock",
    variants: 1,
    variantsByOrientation: {
      horizontal: [0],
      vertical: [1],
      diagonalLeft: [2],
      diagonalRight: [3],
    },
  },
} satisfies Record<string, SpriteDef>;
