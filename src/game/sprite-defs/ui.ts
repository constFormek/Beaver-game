import type { SpriteDef } from "./types";

export const UI_SPRITES = {
  keycapSmall: {
    type: "animated",
    frame: {
      width: 17,
      height: 20,
    },
    animations: {
      idle: {
        fps: 0,
        frames: 0,
        imageId: "keycapSmall.idle",
        loop: false,
      },
      pressed: {
        fps: 4,
        frames: 2,
        imageId: "keycapSmall.pressed",
        loop: false,
      },
    },
  },

  keycapMedium: {
    type: "animated",
    frame: {
      width: 26,
      height: 20,
    },
    animations: {
      idle: {
        fps: 0,
        frames: 0,
        imageId: "keycapMedium.idle",
        loop: false,
      },
      pressed: {
        fps: 4,
        frames: 2,
        imageId: "keycapMedium.pressed",
        loop: false,
      },
    },
  },

  keycapLarge: {
    type: "animated",
    frame: {
      width: 36,
      height: 20,
    },
    animations: {
      idle: {
        fps: 0,
        frames: 0,
        imageId: "keycapLarge.idle",
        loop: false,
      },
      pressed: {
        fps: 4,
        frames: 2,
        imageId: "keycapLarge.pressed",
        loop: false,
      },
    },
  },

  keycapSpace: {
    type: "animated",
    frame: {
      width: 62,
      height: 20,
    },
    animations: {
      idle: {
        fps: 0,
        frames: 0,
        imageId: "keycapSpace.idle",
        loop: false,
      },
      pressed: {
        fps: 4,
        frames: 2,
        imageId: "keycapSpace.pressed",
        loop: false,
      },
    },
  },

  font: {
    type: "static",
    imageId: "font",
    frame: {
      width: 36,
      height: 30,
    },
  },
} satisfies Record<string, SpriteDef>;
