import type { SpritesToLoad } from "./types";

export const spritesToLoad: SpritesToLoad = {
  "wolf.idle": "assets/animals/wolf/idle.png",
  "wolf.walk": "assets/animals/wolf/walk.png",
  "beaver.idle": "assets/animals/beaver/idle.png",
  "beaver.walk": "assets/animals/beaver/walk.png",

  tree: "assets/objects/tree.png",
  trunk: "assets/objects/tree.png",
  berryBush: "assets/objects/berryBush.png",
  bush: "assets/objects/bush.png",
  smallBush: "assets/objects/smallBush.png",
  grassTuft: "assets/decorations/grassTuft.png",
  rock: "assets/decorations/rocks.png",
  dam: "assets/objects/dam.png",

  "keycapSmall.pressed": "assets/ui/keycaps/keycap-small.png",
  "keycapMedium.pressed": "assets/ui/keycaps/keycap-medium.png",
  "keycapLarge.pressed": "assets/ui/keycaps/keycap-large.png",
  "keycapSpace.pressed": "assets/ui/keycaps/keycap-space.png",
  font: "assets/ui/fonts/pixel-font.png",

  branch: "assets/items/branch.png",
  berries: "assets/items/berries.png",
} as const;

export const terrainSheetsToLoad = {
  land: "assets/terrain/dual-grids/land.png",
  sand: "assets/terrain/dual-grids/sand.png",
  mud: "assets/terrain/dual-grids/mud.png",
} as const;
