import { ANIMAL_SPRITES } from "./animals";
import { ITEM_SPRITES } from "./items";
import { ROCK_SPRITES } from "./rocks";
import { VEGETATION_SPRITES } from "./vegetation";
import type { SpriteDef } from "./types";
import { OBJECT_SPRITES } from "./objects";
import { UI_SPRITES } from "./ui";

export type {
  Frame,
  Direction,
  Directions,
  Orientation,
  VariantsByOrientation,
  SpriteBase,
  Animation,
  Animations,
  AnimatedSpriteDef,
  StaticSpriteDef,
  SpriteDef,
} from "./types";

export const SPRITE_DEFS = {
  ...ANIMAL_SPRITES,
  ...VEGETATION_SPRITES,
  ...ROCK_SPRITES,
  ...ITEM_SPRITES,
  ...OBJECT_SPRITES,
  ...UI_SPRITES
} satisfies Record<string, SpriteDef>;

export type SpriteName = keyof typeof SPRITE_DEFS;

// For generic rendering code, expose the optional properties of SpriteDef.
export function getSpriteDef(name: SpriteName): SpriteDef {
  return SPRITE_DEFS[name];
}
