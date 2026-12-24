import type { Animal, Book, Cell, Dog, MutableCrate, Product } from "./domain.js";
import { makeBookCrate, makeDogCell, replaceWithGenericProduct, swapWithCat } from "./invariance.js";

const dogCell: Cell<Dog> = makeDogCell({
  name: "Rex",
  bark: () => undefined,
});

// @ts-expect-error Cell<Dog> нельзя передать туда, где ждут Cell<Animal>
swapWithCat(dogCell);

const bookCrate: MutableCrate<Book> = makeBookCrate({
  sku: "BK-100",
  title: "Алгебра рядом",
  priceRub: 890,
  isbn: "978-5-0000-0001-1",
  pages: 240,
});

// @ts-expect-error MutableCrate<Book> нельзя считать MutableCrate<Product>
replaceWithGenericProduct(bookCrate);

type MethodCell<T> = {
  get(): T;
  set(value: T): void;
};

declare const methodDogCell: MethodCell<Dog>;

function swapMethodCell(cell: MethodCell<Animal>): void {
  cell.set({ name: "Barsik" });
}

// Методы в TypeScript остаются бивариантными даже при strictFunctionTypes.
swapMethodCell(methodDogCell);

void methodDogCell;
