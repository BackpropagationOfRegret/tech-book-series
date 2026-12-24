import { books } from "../catalog.js";
import type { Book, Product, Reader } from "../domain.js";

export function sumCatalog(readers: readonly Reader<Product>[]): number {
  return readers.reduce((sum, read) => sum + read().priceRub, 0);
}

export function bookReaders(catalog: readonly Book[]): Reader<Product>[] {
  return catalog.map((book) => () => book);
}

export function runMarketplaceCatalog(): {
  titles: string[];
  totalRub: number;
} {
  const readers = bookReaders(books);
  return {
    titles: readers.map((read) => read().title),
    totalRub: sumCatalog(readers),
  };
}

const result = runMarketplaceCatalog();
if (result.totalRub !== 2800) {
  throw new Error(`Ожидалась сумма 2800, получено ${result.totalRub}`);
}

console.log(JSON.stringify(result, null, 2));
