import type { Animal, Dog, Reader } from "./domain.js";

/** Источник сужается: Reader<Dog> можно отдать туда, где ждут Reader<Animal>. */
export function printNames(getAnimal: Reader<Animal>): string {
  return getAnimal().name;
}

export const getDog: Reader<Dog> = () => ({
  name: "Rex",
  bark: () => undefined,
});

export function demonstrateCovariance(): { animalName: string } {
  return { animalName: printNames(getDog) };
}
