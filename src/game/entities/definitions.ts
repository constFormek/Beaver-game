import { DEV_MOVING_SPEED } from "../constants";
import type { EntityDef } from "../types";

export const ENTITY_DEFS = {
  beaver: { sprite: "beaver", speed: DEV_MOVING_SPEED, hitbox: { offsetX: 8, offsetY: 28, width: 14, height: 4 } },
  // bird, fish, and so on later
} satisfies Record<string, EntityDef>;