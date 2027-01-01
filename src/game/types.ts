import type { CHARACTER_WIDTHS } from "./constants";
import type { keyBinding } from "./input/controls";

export type Size = {
  width: number;
  height: number;
};

export interface Camera {
  x: number;
  y: number;
}

export type Hitbox = {
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
};
export type TileDef = {
  solid?: boolean;
  speedMultiplier?: number;
  variations: number;
  animationFrames: number;
  dimensions: Size;
};

export type RectangleEdges = {
  left: number;
  right: number;
  top: number;
  bottom: number;
};

export type InputAction = keyof typeof keyBinding;

export type ResourceType = Partial<Record<Resource, number>>;
export type PlayerResources = Record<Resource, number>;
export type Resource = "sticks" | "mud" | "food";

export type PlayerStats = {
  satiety: number,
  health: number,
}



export type Character = keyof typeof CHARACTER_WIDTHS;
