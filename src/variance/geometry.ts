import type { Vec2 } from "./domain.js";

export function length(vector: Vec2): number {
  return Math.sqrt(vector.x ** 2 + vector.y ** 2);
}

export function distance(from: Vec2, to: Vec2): number {
  return length({ x: to.x - from.x, y: to.y - from.y });
}

/** Поворот на 90° против часовой стрелки: (x, y) ↦ (−y, x). */
export function rotate90(vector: Vec2): Vec2 {
  return { x: -vector.y, y: vector.x };
}

export function rotate90Around(point: Vec2, origin: Vec2): Vec2 {
  const shifted = { x: point.x - origin.x, y: point.y - origin.y };
  const rotated = rotate90(shifted);
  return { x: rotated.x + origin.x, y: rotated.y + origin.y };
}
