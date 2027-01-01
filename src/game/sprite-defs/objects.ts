import type { SpriteDef } from "./types";

export const OBJECT_SPRITES = {
  dam: {
    type: "static",
    imageId: "dam",
    frame: {
      width: 96,
      height: 32,
    },
  },
} satisfies Record<string, SpriteDef>;
