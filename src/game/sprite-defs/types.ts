import type { ITEM_SPRITES } from "./items";

export type Frame = {
  width: number;
  height: number;
};

// An animal's current facing selects a row in its animation sheet.
export type Direction = "up" | "right" | "down" | "left";
export type Directions = Record<Direction, number>;

// Placement chooses an artwork variant once, when the object spawns.
export type Orientation =
  | "horizontal"
  | "vertical"
  | "diagonalLeft"
  | "diagonalRight";

export type VariantsByOrientation = Record<Orientation, readonly number[]>;

export type SpriteBase = {
  frame: Frame;
  variants?: number; // Total number of designs. Defaults to 1.
  variantsByOrientation?: VariantsByOrientation; // Zero-based IDs.
};

export type Animation = {
  frames: number;
  fps: number;
  imageId: string;
  loop?: boolean; // Defaults to true.
};

// Always provide a resting pose. Other states vary by sprite.
export type Animations = {
  idle: Animation;
  [state: string]: Animation | undefined;
};

export type ResourceItem = keyof typeof ITEM_SPRITES

export type AnimatedSpriteDef = SpriteBase & {
  type: "animated";
  animations: Animations;
  directions?: Directions;
};

export type StaticSpriteDef = SpriteBase & {
  type: "static";
  imageId: string;
};

export type SpriteDef = AnimatedSpriteDef | StaticSpriteDef;
