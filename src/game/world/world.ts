import { TILE_SIZE } from "../constants";
import { camera } from "../engine/camera";
import { player } from "../engine/player";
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
    deadzone: {
        x: camera.x + 72,
        y: camera.y + 72,
        width: 200,
        height: 200,
    }
}
