import type { Animal, Book, Cell, Dog, MutableCrate, Product } from "./domain.js";

export function swapWithCat(cell: Cell<Animal>): void {
  cell.set({ name: "Barsik" });
}

export function makeDogCell(initial: Dog): Cell<Dog> {
  let current = initial;
  return {
    get: () => current,
    set: (value) => {
      current = value;
    },
  };
}

export function makeBookCrate(initial: Book): MutableCrate<Book> {
  let current = initial;
  return {
    peek: () => current,
    put: (value) => {
      current = value;
    },
  };
}

/**
 * MutableCrate<Book> нельзя передать туда, где ждут MutableCrate<Product>:
 * внутрь записали бы обычный товар без isbn.
 */
export function replaceWithGenericProduct(crate: MutableCrate<Product>): void {
  crate.put({
    sku: "MG-01",
    title: "Кружка",
    priceRub: 450,
  });
}

export function demonstrateInvariance(): { dogName: string } {
  const dogCell = makeDogCell({
    name: "Rex",
    bark: () => undefined,
  });

  // Если бы Cell<Dog> считался Cell<Animal>, следующая строка записала бы
  // объект без bark() в ячейку собак.
  // swapWithCat(dogCell); // ошибка при strictFunctionTypes

  return { dogName: dogCell.get().name };
}
