import { loadedSprites } from "../assets/loader";
import {
  CHARACTER_WIDTHS,
  CHARACTERS,
  CHARACTER_CELL_SIZE,
  MAXIMUM_HEALTH,
  MAXIMUM_SATIETY,
} from "../constants";
import { ENTITY_DEFS } from "../entities/definitions";
import type { Dam } from "../entities/types";
import { clamp } from "../helpers";
import { SPRITE_DEFS, type SpriteDef } from "../sprite-defs";
import type { ResourceItem } from "../sprite-defs/types";
import { playersResources, playerStats } from "../state";
import type { Character, Resource } from "../types";
import type { BarOptions } from "./types";

export const drawKeycap = (
  ctx: CanvasRenderingContext2D,
  keyCode: string,
  position: { x: number; y: number },
  scale?: number,
) => {
  const keyLabel = keyCode.substring(3).toLowerCase();

  if (!hasCharacterWidth(keyLabel)) {
    throw new Error(`Missing width for character "${keyLabel}"`);
  }

  const drawingScale = scale ?? 1;
  if (keyLabel.length === 1) {
    const keycapImg = loadedSprites["keycapSmall.pressed"];
    const { width, height } = SPRITE_DEFS["keycapSmall"].frame;
    ctx.drawImage(
      keycapImg,
      0,
      0,
      width,
      height,
      position.x,
      position.y,
      width * drawingScale,
      height * drawingScale,
    );

    const charWidth = CHARACTER_WIDTHS[keyLabel];
    const centeringOffsetX =
      (width * drawingScale - charWidth * drawingScale) / 2;
    const labelVerticalOffset = 7 * drawingScale;

    drawCharacter(
      ctx,
      keyLabel,
      {
        x: Math.round(position.x + centeringOffsetX),
        y: position.y + labelVerticalOffset,
      },
      drawingScale,
    );
  }
};

export const drawCharacter = (
  ctx: CanvasRenderingContext2D,
  character: Character,
  position: { x: number; y: number },
  scale?: number,
) => {
  const drawingScale = scale ?? 1;
  const charactersInRow = 6;
  const characterCellSize = 6;
  const fontImage = loadedSprites["font"];
  const characterIndex = CHARACTERS.indexOf(character);

  if (characterIndex === -1) {
    throw new Error(`Character "${character}" is missing from the font`);
  }

  const characterWidth = CHARACTER_WIDTHS[character];

  const sy = Math.floor(characterIndex / charactersInRow) * characterCellSize;
  const sx = (characterIndex % charactersInRow) * characterCellSize;
  ctx.drawImage(
    fontImage,
    sx,
    sy,
    characterWidth,
    characterCellSize,
    position.x,
    position.y,
    characterWidth * drawingScale,
    characterCellSize * drawingScale,
  );
};

export const drawText = (
  ctx: CanvasRenderingContext2D,
  text: string,
  startingPos: { x: number; y: number },
) => {
  const wordSpacing = 3;
  const characterSpacing = 1;

  let currentXPos = startingPos.x;

  for (const char of text) {
    if (char === " ") {
      currentXPos += wordSpacing;
      continue;
    }
    if (!hasCharacterWidth(char)) {
      throw new Error(`Missing width for character "${char}"`);
    }
    const charWidth = CHARACTER_WIDTHS[char];

    drawCharacter(ctx, char, { x: currentXPos, y: startingPos.y });
    currentXPos += charWidth + characterSpacing;
  }
};

export const drawResourceCounter = (
  ctx: CanvasRenderingContext2D,
  spriteId: ResourceItem,
  amount: number,
  position: { x: number; y: number },
) => {
  const spriteDef: SpriteDef = SPRITE_DEFS[spriteId];
  const { frame } = spriteDef;
  const image = loadedSprites[spriteDef.imageId];

  ctx.drawImage(
    image,
    0,
    0,
    frame.width,
    frame.height,
    position.x,
    position.y,
    frame.width,
    frame.height,
  );

  const horizontalSpacing = 3;
  const amountX = position.x + frame.width + horizontalSpacing;
  const amountY = position.y + frame.height / 2 - CHARACTER_CELL_SIZE / 2;
  drawText(ctx, amount.toString(), { x: amountX, y: amountY });
};

const resourcesMap = {
  sticks: "branch",
  mud: undefined,
  food: "berries",
} satisfies Partial<Record<Resource, ResourceItem>>;

const renderResources = (ctx: CanvasRenderingContext2D) => {
  const resources = Object.keys(playersResources) as Resource[];
  const iconWidth = 18; // imma create separate icons that  are going to be like 8x8 maybe
  const resourceCounterWidth = iconWidth + 2 * CHARACTER_CELL_SIZE;
  const resourceCounterSpacing = 10;
  const startingPos = {
    x: 40,
    y: 80,
  };

  let currentX = startingPos.y;

  for (const resource of resources) {
    if (!resourcesMap[resource]) continue;
    drawResourceCounter(
      ctx,
      resourcesMap[resource],
      playersResources[resource],
      {
        x: currentX,
        y: startingPos.y,
      },
    );
    currentX += resourceCounterWidth + resourceCounterSpacing;
  }
};

const hasCharacterWidth = (value: string): value is Character => {
  return Object.hasOwn(CHARACTER_WIDTHS, value);
};

export const renderDurabilityBar = (
  ctx: CanvasRenderingContext2D,
  entity: Dam,
) => {
  const { maxDurability } = ENTITY_DEFS["dam"];
  renderBar(ctx, {
    value: entity.durability,
    maxValue: maxDurability,
    foreground: "#3b6513",
    background: "#222034",
    position: { x: entity.x + 12, y: entity.y - 50 },
    dimensions: { width: 64, height: 6 },
  });
};

export const renderBar = (
  ctx: CanvasRenderingContext2D,
  options: BarOptions,
) => {
  const { value, maxValue, dimensions, foreground, background, position } =
    options;
  if (maxValue <= 0) throw new Error("Max value cannot be lower than 0!");
  const ratio = clamp(value / maxValue, 0, 1);
  const barWidth = Math.round(ratio * dimensions.width);

  ctx.fillStyle = background;
  ctx.fillRect(position.x, position.y, dimensions.width, dimensions.height);
  ctx.fillStyle = foreground;
  ctx.fillRect(position.x, position.y, barWidth, dimensions.height);
};

export const renderHUD = (ctx: CanvasRenderingContext2D) => {
  renderBar(ctx, {
    value: playerStats.health,
    maxValue: MAXIMUM_HEALTH,
    position: { x: 10, y: 15 },
    dimensions: { width: 96, height: 8 },
    foreground: "#3b6513",
    background: "#222034",
  });

  renderBar(ctx, {
    value: playerStats.satiety,
    maxValue: MAXIMUM_SATIETY,
    position: { x: 10, y: 25 },
    dimensions: { width: 96, height: 8 },
    foreground: "#3b6513",
    background: "#222034",
  });
  drawText(ctx, "siemanko to test minimum", { x: 5, y: 5 });

  renderResources(ctx);
};
