import type { Book } from "./domain.js";

export const books: readonly Book[] = [
  {
    sku: "BK-100",
    title: "Алгебра рядом",
    priceRub: 890,
    isbn: "978-5-0000-0001-1",
    pages: 240,
  },
  {
    sku: "BK-108",
    title: "Типы на практике",
    priceRub: 1240,
    isbn: "978-5-0000-0002-8",
    pages: 312,
  },
  {
    sku: "BK-115",
    title: "Складской учёт",
    priceRub: 670,
    isbn: "978-5-0000-0003-5",
    pages: 198,
  },
];
