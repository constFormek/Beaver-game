import type { SpriteDef } from "./types";

// Both pickups give sticks. Store the amount in gameplay data.
export const ITEM_SPRITES = {
  branch: {
    type: "static",
    frame: { width: 16, height: 16 },
    imageId: "branch",
  },
  /*stickCluster: {
    type: "static",
    frame: { width: 16, height: 16 },
    imageId: "stickCluster",
  },*/
  berries: {
    type: "static",
    frame: {width: 18, height: 12},
    imageId: "berries",
    variants: 2,
  }
} satisfies Record<string, SpriteDef>;
