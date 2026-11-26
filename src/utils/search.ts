import type { Recipe } from "../types";
import { normalize } from "./text";

export const MIN_QUERY_LENGTH = 3;

export function searchRecipes(recipes: Recipe[], query: string): Recipe[] {
  const needle = normalize(query);
  if (needle.length < MIN_QUERY_LENGTH) return recipes;

  return recipes.filter(
    ({ name, description, ingredients }) =>
      normalize(name).includes(needle) ||
      normalize(description).includes(needle) ||
      ingredients.some(({ ingredient }) =>
        normalize(ingredient).includes(needle),
      ),
  );
}
