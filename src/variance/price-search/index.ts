import type { PriceRow } from "../domain.js";
import { binarySearchSku, type SearchResult } from "../search.js";

export const priceList: readonly PriceRow[] = [
  { sku: "101", priceRub: 890 },
  { sku: "108", priceRub: 1240 },
  { sku: "115", priceRub: 670 },
  { sku: "122", priceRub: 450 },
  { sku: "130", priceRub: 2100 },
  { sku: "141", priceRub: 980 },
  { sku: "155", priceRub: 1560 },
];

export function runPriceSearch(): SearchResult & { priceRub: number } {
  const result = binarySearchSku(priceList, "130");
  if (result.index === null) {
    throw new Error("SKU 130 не найден");
  }

  const row = priceList[result.index];
  if (row === undefined) {
    throw new Error("Индекс найденной строки пуст");
  }

  return { ...result, priceRub: row.priceRub };
}

const result = runPriceSearch();
if (result.index !== 4 || result.priceRub !== 2100) {
  throw new Error(`Неверный поиск: ${JSON.stringify(result)}`);
}

console.log(JSON.stringify(result, null, 2));
