import type { Tag } from "../types";
import type { buildIndex } from "./filterRecipes";
import { normalize } from "./text";

export type IndexedRecipe = ReturnType<typeof buildIndex>[number];

// est-ce que la recette correspond à un seul tag ?
export function matchesTag(item: IndexedRecipe, tag: Tag): boolean {
  const value = normalize(tag.value);

  if (tag.type === "ingredients") {
    return item.ingredients.has(value);
  }
  if (tag.type === "ustensils") {
    return item.ustensils.has(value);
  }
  return item.appliance === value;
}
