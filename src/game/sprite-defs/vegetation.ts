import type { SpriteDef } from "./types";

/*const fourOrientations = {
  horizontal: [0],
  vertical: [1],
  diagonalLeft: [2],
  diagonalRight: [3],
} satisfies VariantsByOrientation;*/

export const VEGETATION_SPRITES = {
  tree: {
    type: "static",
    frame: { width: 68, height: 94 },
    imageId: "tree",
    /*animations: {
      idle: { frames: 1, fps: 0, imageId: "tree.idle" },
      //hit: { frames: 3, fps: 8, imageId: "tree.hit", loop: false },
      //falling: { frames: 6, fps: 10, imageId: "tree.falling", loop: false },
    },*/
  },
  trunk: {
    type: "static",
    frame: {width: 68, height: 94},
    imageId: "tree",
  },
  berryBush: {
    type: "static",
    frame: { width: 25, height: 20},
    imageId: "berryBush",
    variants: 2,
  },
  bush: {
    type: "static",
    frame: { width: 25, height: 20 },
    imageId: "bush",
    variants: 2,
  },
  smallBush: {
    type: "static",
    frame: { width: 19, height: 15 },
    imageId: "smallBush",
    variants: 1,
  },
  reeds: {
    type: "static",
    frame: { width: 33, height: 17 },
    variants: 7,
    variantsByOrientation: {
      horizontal: [0, 1, 2, 3],
      vertical: [],
      diagonalLeft: [4,5],
      diagonalRight: [8]
    },
    imageId: "reeds",
  },
  grassTuft: {
    type: "static",
    frame: { width: 7, height: 9 },
    imageId: "grassTuft",
    variants: 1,
    variantsByOrientation: {
      horizontal: [0],
      vertical: [],
      diagonalLeft: [],
      diagonalRight: [],
    },
  },
  /*grassClump: {
    type: "static",
    frame: { width: 32, height: 16 },
    imageId: "grassClump",
    variants: 4,
    variantsByOrientation: fourOrientations,
  },*/
} satisfies Record<string, SpriteDef>;
