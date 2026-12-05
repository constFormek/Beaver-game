import type { SpriteToLoad } from "./types";

export const spritesToLoadMap = {
    "beaver": {
      idle: ["beaver-idle-up", "beaver-idle-down", "beaver-idle-right", "beaver-idle-left"],
      walk: [],
    },
    // include more sprites later 
  } as const satisfies SpriteToLoad;
