import type { Vec2 } from "../domain.js";
import { distance, length, rotate90, rotate90Around } from "../geometry.js";

export function runWarehouseMap(): {
  original: Vec2;
  rotated: Vec2;
  lengthBefore: number;
  lengthAfter: number;
  warehouseDistanceBefore: number;
  warehouseDistanceAfter: number;
  rackARotated: Vec2;
  rackBRotated: Vec2;
} {
  const original: Vec2 = { x: 3, y: 4 };
  const rotated = rotate90(original);

  const rackA: Vec2 = { x: 2, y: 1 };
  const rackB: Vec2 = { x: 5, y: 5 };
  const origin: Vec2 = { x: 0, y: 0 };
  const rackARotated = rotate90Around(rackA, origin);
  const rackBRotated = rotate90Around(rackB, origin);

  return {
    original,
    rotated,
    lengthBefore: length(original),
    lengthAfter: length(rotated),
    warehouseDistanceBefore: distance(rackA, rackB),
    warehouseDistanceAfter: distance(rackARotated, rackBRotated),
    rackARotated,
    rackBRotated,
  };
}

const result = runWarehouseMap();
if (
  result.lengthBefore !== 5 ||
  result.lengthAfter !== 5 ||
  result.warehouseDistanceBefore !== 5 ||
  result.warehouseDistanceAfter !== 5
) {
  throw new Error(`Инвариант длины нарушен: ${JSON.stringify(result)}`);
}

console.log(JSON.stringify(result, null, 2));
