import { ENTITY_DEFS } from "../entities/definitions";
import type { AnimatedEntity } from "../entities/types";
import { getCombatState } from "../features/combat";
import { SPRITE_DEFS, type SpriteDef } from "../sprite-defs";
import { viewport } from "../state";
import { renderEntity } from "./entities";
import { drawKeycap, renderBar } from "./ui";



export const renderCombat = (ctx: CanvasRenderingContext2D) => {
  const combatState = getCombatState();
  if (!combatState) return;

  // render scene
  const { width, height } = viewport.internalSize;
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, width, height);

  // render player and enemy

  const { player, enemy } = combatState;
  renderCombatant({ ctx, entity: player, scale: 4, position: "left" });
  renderCombatant({ ctx, entity: enemy, scale: 4, position: "right" });

  // ui
  if (!combatState.challenge) return;

  renderBar(ctx, {
    dimensions: { width: 100, height: 20 },
    position: {
      x: viewport.internalSize.width * 0.3,
      y: viewport.internalSize.height * 0.2,
    },
    foreground: "#fff",
    background: "#ccc",
    value: combatState.challenge.timeLimit - combatState.challenge.elapsedTime,
    maxValue: combatState.challenge.timeLimit,
  });

  const { keys } = combatState.challenge;

  const spriteDef: SpriteDef = SPRITE_DEFS["keycapSmall"];
  const drawingScale = 2;
  const keyCapGap = 5;
  const totalWidth =
    keys.length * spriteDef.frame.width * drawingScale + (keys.length - 1) * keyCapGap;
  let posX = viewport.internalSize.width * 0.5 - totalWidth / 2;
  const posY = viewport.internalSize.height * 0.3;
  for (const key of keys) {
    drawKeycap(ctx, key, { x: Math.round(posX), y: Math.round(posY) }, drawingScale);
    posX += keyCapGap + spriteDef.frame.width * drawingScale;
  }
};

const renderCombatant = ({
  ctx,
  entity,
  scale,
  position,
}: {
  ctx: CanvasRenderingContext2D;
  entity: AnimatedEntity;
  scale: number;
  position: "left" | "right";
}) => {
  const positioningX = position === "left" ? 0.25 : 0.75;
  const spriteName = ENTITY_DEFS[entity.kind].sprite;
  const { frame }: SpriteDef = SPRITE_DEFS[spriteName];

  const offsetX = (frame.width * scale) / 2;
  const offsetY = (frame.height * scale) / 2;
  const combatantX = positioningX * viewport.internalSize.width - offsetX;
  const combatantY = 0.5 * viewport.internalSize.height - offsetY;

  const drawingPos = {
    x: Math.round(combatantX),
    y: Math.round(combatantY),
  };
  renderEntity({
    ctx,
    entity,
    isInteractionTarget: false,
    scaleOverride: scale,
    coordinatesOverride: drawingPos,
  });
};
