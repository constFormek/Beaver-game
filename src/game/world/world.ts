import { TILE_SIZE } from "../constants";

import { player } from "../state";
import type { World } from "../types";

export const world: World = {
    sizeInTiles: {
        width: 100,
        height: 50,
    },  
    sizeInPx: {
        width: 100 * TILE_SIZE,
        height: 50 * TILE_SIZE,
    },  
    camera: {
        x: player.x,
        y: player.y,
    },
    tiles: [
        [0,1,0,1,0,1,0,1,1,1],
        [0,1,0,1,0,1,0,1,1,1],
        [0,1,0,1,0,1,0,1,1,1],
        [0,1,0,1,0,1,0,1,1,1],
        [0,1,0,1,0,1,0,1,1,1],

    ]

}
