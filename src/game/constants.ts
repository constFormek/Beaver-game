export const CANVAS_TARGET_W = 560;
export const CANVAS_TARGET_H = 315;
export const TILE_SIZE = 32;

export const MOVING_SPEED = 150;
export const DEV_MOVING_SPEED = 100;

export const DEADZONE_MARGIN_PERCENTAGE = 30;
export const INTERACTION_RANGE = 15;

export const MAXIMUM_HEALTH = 100;
export const MAXIMUM_SATIETY = 100;
export const SATIETY_LOSS_PER_SECOND = 0.5;
export const STARVATION_DAMAGE_PER_SECOND = 2;
export const SATIETY_RESTORE_PER_FOOD = 20;
export const MIN_MISSING_SATIETY = 5;
export const PLAYER_ATTACK_DAMAGE = 15;

export const TERRAIN = {
  grass: 1,
  water: 0,
  sand: 2,
  mud: 3,
} as const;
export const CHARACTERS = "abcdefghijklmnopqrstuvwxyz1234567890";
export const CHARACTER_CELL_SIZE = 6
export const CHARACTER_WIDTHS = {
  a: 3,
  b: 3,
  c: 3,
  d: 3,
  e: 3,
  f: 3,
  g: 3,
  h: 3,
  i: 3,
  j: 4,
  k: 3,
  l: 3,
  m: 5,
  n: 4,
  o: 3,
  p: 3,
  q: 4,
  r: 3,
  s: 3,
  t: 3,
  u: 3,
  v: 3,
  w: 5,
  x: 5,
  y: 3,
  z: 3,
  "1": 3,
  "2": 3,
  "3": 3,
  "4": 3,
  "5": 3,
  "6": 3,
  "7": 3,
  "8": 3,
  "9": 3,
  "0": 3,
};
