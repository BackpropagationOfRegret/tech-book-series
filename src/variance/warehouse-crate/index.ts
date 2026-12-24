import { books } from "../catalog.js";
import type { Book, Product, ReadonlyCrate } from "../domain.js";
import { makeBookCrate } from "../invariance.js";

export function crateTotal(crate: ReadonlyCrate<Product>): number {
  return crate.peek().priceRub;
}

export function runWarehouseCrate(): {
  title: string;
  priceRub: number;
  isbn: string;
} {
  const book = books[0];
  if (book === undefined) {
    throw new Error("Каталог книг пуст");
  }

  const crate: ReadonlyCrate<Book> = {
    peek: () => book,
  };

  const mutable = makeBookCrate(book);
  // replaceWithGenericProduct(mutable); // ошибка: MutableCrate инвариантен

  return {
    title: crate.peek().title,
    priceRub: crateTotal(crate),
    isbn: mutable.peek().isbn,
  };
}

const result = runWarehouseCrate();
if (result.priceRub !== 890) {
  throw new Error(`Ожидалась цена 890, получено ${result.priceRub}`);
}

console.log(JSON.stringify(result, null, 2));
