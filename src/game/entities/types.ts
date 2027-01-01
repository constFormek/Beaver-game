import type { Direction, SPRITE_DEFS, SpriteName } from "../sprite-defs";
import type { Resource, ResourceType } from "../types";
import type { ENTITY_DEFS, EntityKind } from "./definitions";
import type { interactionHandlers } from "./interactions";

export type EntityInstance = AnimatedEntity | StaticEntity;

type EntityBase = {
  x: number;
  y: number;
};

export type Dam = EntityBase & {
  kind: "dam";
  durability: number;
};

export type AnimatedEntity = EntityBase & {
  kind: AnimatedEntityKind;
  state: "idle" | "run" | "walk" | "dead" | "hurt" | "swim";
  frameIndex: number;
  elapsedTime: number;
  controller?: "ai" | "player";
  facingDirection?: Direction;
  currentHealth?: number,
};
export type StaticEntity =
  | Dam
  | (EntityBase & { kind: Exclude<StaticEntityKind, "dam"> });

type EntitySprite<K extends EntityKind> = (typeof ENTITY_DEFS)[K]["sprite"];
type EntitySpriteType<K extends EntityKind> =
  (typeof SPRITE_DEFS)[EntitySprite<K>]["type"];

type EntityKindBySpriteType<T extends "animated" | "static"> = {
  [K in EntityKind]: EntitySpriteType<K> extends T ? K : never;
}[EntityKind];

export type EntityDef = {
  sprite: SpriteName;
  hitbox: { offsetX: number; offsetY: number; width: number; height: number };
  scale: number;
  solid?: boolean;
  speed?: number;
  interactions?: Partial<InteractionDefs>;
  resourcesDropped?: ResourceType;
  combat?: {
    maxHealth: number,
    attackDamage: number
  }
};

export type InteractionType = keyof typeof interactionHandlers;

export type InteractionDefs = {
  harvest: HarvestingDef;
  pickUp: PickUpDef;
  repair: repairDef;
};

export type Interaction = keyof InteractionDefs;

type HarvestingDef = {
  transformsInto: "trunk" | "bush";
  requiredPresses: number;
  drop: "branch" | "berries";
};

type PickUpDef = {
  amount: number;
  resourceType: Resource
};

type repairDef = {
  requiredItem: "branch";
  requiredAmount: number;
  durabilityRestored: number;
};

type StaticEntityKind = EntityKindBySpriteType<"static">;
type AnimatedEntityKind = EntityKindBySpriteType<"animated">;
