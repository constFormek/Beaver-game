# Sprite definitions

Import from the folder with `import { getSpriteDef, SPRITE_DEFS } from "./sprite-defs"`.
In your entity types, use `import type { SpriteName } from "./sprite-defs"` and give a visible entity definition a `sprite: SpriteName` property. The registry also supports decorations that have no entity.

## Match the files to your artwork

- The image IDs, frame sizes, clip lists, counts, FPS and row order are editable examples. Use the actual export dimensions including transparent padding. Register IDs with your loader and remove unexported clips before preloading. This folder contains definitions only.
- Animals use rows up, right, down, left. Set a different map for any sheet with a different order. The earlier boar used down, up, left, right. Keep your boar and fox entries in animals.ts if you still need them.
- Use the existing tree sheet as tree.idle. For a single frame, display frame 0 and skip time advancement. Play hit and falling once. When falling finishes, gameplay code can replace the tree with trunk and spawn wood.
- Static images use equally sized cells without gutters. Derive the number of columns from image width divided by frame width. Count variants from zero, across a row and then down. For 4 columns, variant 5 is column 1, row 1. Blank trailing cells do not count.
- For animated images, columns are animation frames. Use one row per variant for reeds. For animals, rows are directions. If one sprite needs both, group the four direction rows together for each variant.
- For placement, look up variantsByOrientation[orientation] and choose one ID once. Save that ID on the instance. The example uses horizontal, vertical, diagonalLeft and diagonalRight for scenery. Change the lists to match the actual sheet. ID 4 is the fifth tuft and ID 5 is the sixth. Variants can appear in multiple lists.
- getSpriteDef(name) returns the shared union for rendering. Use def.variants ?? 1. Narrow on def.type before reading imageId or animations. For an animated sprite, use def.animations[state] ?? def.animations.idle if you want an idle fallback.
- The previous StateType only covered movement. Include the action names you actually use if your runtime restricts the allowed animation states.
- Keep object names unique across categories. Object spread keeps the last value when keys collide.

## One resource, two appearances

For fixed rewards, you can reuse your existing pickUp handler. These example fields go alongside your real hitboxes and scale in ENTITY_DEFS.

```ts
branch: {
  sprite: "branch",
  interactions: ["pickUp"],
  resourcesDropped: { sticks: 1 },
},
stickCluster: {
  sprite: "stickCluster",
  interactions: ["pickUp"],
  resourcesDropped: { sticks: 3 },
},
```

If the amount varies on each drop, store a positive stick count on that pickup instance. Pick its sprite once when spawning and add the stored count to inventory when collected. One stick uses branch and two or more use stickCluster. Both sprites assume their own image. For a shared 32×16 sheet, you can instead use one static definition with two variants and explicitly choose variant 0 or 1 from the count.
