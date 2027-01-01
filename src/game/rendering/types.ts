import type { Size } from "../types";

export type BarOptions = {
  dimensions: Size;
  position: { x: number; y: number };
  foreground: string;
  background: string;
  value: number;
  maxValue: number;
};