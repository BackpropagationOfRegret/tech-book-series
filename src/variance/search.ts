import type { PriceRow } from "./domain.js";

export type SearchStep = {
  iteration: number;
  left: number;
  right: number;
  mid: number;
  midSku: string;
  decision: "found" | "go-right" | "go-left";
};

export type SearchResult = {
  index: number | null;
  steps: SearchStep[];
};

/**
 * Инвариант: если sku есть в отсортированном прайсе,
 * его индекс лежит в отрезке [left, right].
 */
export function binarySearchSku(rows: readonly PriceRow[], sku: string): SearchResult {
  let left = 0;
  let right = rows.length - 1;
  const steps: SearchStep[] = [];
  let iteration = 0;

  while (left <= right) {
    iteration += 1;
    const mid = Math.floor((left + right) / 2);
    const row = rows[mid];
    if (row === undefined) {
      throw new Error("Индекс вышел за границы прайса");
    }

    if (row.sku === sku) {
      steps.push({
        iteration,
        left,
        right,
        mid,
        midSku: row.sku,
        decision: "found",
      });
      return { index: mid, steps };
    }

    if (row.sku < sku) {
      steps.push({
        iteration,
        left,
        right,
        mid,
        midSku: row.sku,
        decision: "go-right",
      });
      left = mid + 1;
    } else {
      steps.push({
        iteration,
        left,
        right,
        mid,
        midSku: row.sku,
        decision: "go-left",
      });
      right = mid - 1;
    }
  }

  return { index: null, steps };
}
