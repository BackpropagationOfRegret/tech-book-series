/** Предметные типы выпуска: иерархия, чтение, запись, ячейка. */

export type Animal = {
  name: string;
};

export type Dog = Animal & {
  bark(): void;
};

export type Cat = Animal & {
  meow(): void;
};

export type Reader<T> = () => T;

export type Writer<T> = (value: T) => void;

/**
 * Поля-функции, а не методы: при strictFunctionTypes
 * параметры методов в TypeScript проверяются бивариантно.
 */
export type Cell<T> = {
  get: () => T;
  set: (value: T) => void;
};

export type Product = {
  sku: string;
  title: string;
  priceRub: number;
};

export type Book = Product & {
  isbn: string;
  pages: number;
};

export type Payment = {
  id: string;
  amountRub: number;
  payer: string;
};

export type CardPayment = Payment & {
  last4: string;
  feeRate: number;
};

export type ReadonlyCrate<T> = {
  peek: () => T;
};

export type WriteonlyCrate<T> = {
  put: (value: T) => void;
};

export type MutableCrate<T> = ReadonlyCrate<T> & WriteonlyCrate<T>;

export type Vec2 = {
  x: number;
  y: number;
};

export type PriceRow = {
  sku: string;
  priceRub: number;
};
