import { ENTITY_DEFS } from "../entities/definitions";
import type { EntityInstance } from "../entities/types";
import { clamp } from "../helpers";
import { playersResources } from "../state";

export const repair = (_actor: EntityInstance, target: EntityInstance) => {
  if (target.kind !== "dam") return;

  const { maxDurability } = ENTITY_DEFS["dam"];
  const missingDurability = maxDurability - target.durability;
  const MIN_REPAIR_DAMAGE = 5;
  if (playersResources.sticks <= 0 || missingDurability < MIN_REPAIR_DAMAGE)
    return;

  const newDurability = target.durability + 20;
  playersResources.sticks -= 1;

  target.durability = clamp(newDurability, 0, maxDurability);
};
