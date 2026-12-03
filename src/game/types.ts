export type Size = {
  width: number;
  height: number;
};

export interface Camera {
    x: number,
    y: number,
}

export interface World {
    sizeInTiles: Size,
}