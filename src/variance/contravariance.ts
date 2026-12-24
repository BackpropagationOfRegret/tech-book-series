import type { Animal, Dog, Writer } from "./domain.js";

/** Приёмник расширяется: Writer<Animal> можно отдать туда, где ждут Writer<Dog>. */
export function feedDog(feed: Writer<Dog>): Dog {
  const dog: Dog = {
    name: "Rex",
    bark: () => undefined,
  };
  feed(dog);
  return dog;
}

export const feedAnyAnimal: Writer<Animal> = (animal) => {
  void animal.name;
};

export function demonstrateContravariance(): { fedName: string } {
  return { fedName: feedDog(feedAnyAnimal).name };
}
