import { TILE_SIZE } from "../constants";
import { player } from "../state";

import { decorations } from "./decorations";
import type { World } from "./types";

const pond: World["tiles"] = [
  [
    1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
    1, 1, 1, 1, 1,
  ],
  [
    1, 1, 2, 2, 2, 3, 3, 3, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1,
    1, 1, 1, 1, 1,
  ],
  [
    1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1,
    1, 1, 1, 1, 1,
  ],
  [
    1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1,
    1, 1, 1, 1, 1,
  ],
  [
    1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    1, 1, 1, 1, 1,
  ],
  [
    1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    0, 1, 1, 1, 1,
  ],
  [
    1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    1, 1, 1, 1, 1,
  ],
  [
    1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1,
    1, 1, 1, 1, 1,
  ],
  [
    1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1,
    1, 1, 1, 1, 1,
  ],
  [
    1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
    1, 1, 1, 1, 1,
  ],
  [1, 1, 1, 1, 1, 1],
  [1, 1, 2, 2, 1, 1],
  [1, 2, 2, 0, 0, 1],
  [1, 3, 0, 0, 0, 1],
  [1, 3, 3, 2, 2, 1],
  [1, 1, 1, 1, 1, 1],
];

const tiles: World["tiles"] = Array.from({ length: 50 }, () =>
  Array(70).fill(1),
);

for (let row = 0; row < pond.length; row++) {
  for (let col = 0; col < pond[row].length; col++) {
    tiles[row + 1][col + 1] = pond[row][col];
  }
}

const width = tiles[0].length;
const height = tiles.length;

export const world: World = {
  sizeInTiles: {
    width,
    height,
  },
  sizeInPx: {
    width: width * TILE_SIZE,
    height: height * TILE_SIZE,
  },
  camera: {
    x: player.x,
    y: player.y,
  },
  tiles,
  decorations: decorations,
  waterReflections: [],
};
