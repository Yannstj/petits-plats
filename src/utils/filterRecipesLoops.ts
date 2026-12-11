import type { Recipe, Tag } from "../types";
import type { buildIndex } from "./filterRecipes";
import { MIN_QUERY_LENGTH } from "../constants"; // 3
import { matchesTag, type IndexedRecipe } from "./matchesTag";
import { normalize } from "./text";

type Index = ReturnType<typeof buildIndex>;
// est-ce que la recette correspond à TOUS les tags ?
function matchesAllTags(item: IndexedRecipe, tags: Tag[]): boolean {
  for (let i = 0; i < tags.length; i++) {
    if (!matchesTag(item, tags[i])) {
      return false; // un seul tag qui ne va pas : on arrête
    }
  }
  return true;
}

export function filterRecipesLoops(
  index: Index,
  query: string,
  tags: Tag[],
): Recipe[] {
  const search = normalize(query);
  const results: Recipe[] = [];

  for (let i = 0; i < index.length; i++) {
    const item = index[i];

    if (search.length >= MIN_QUERY_LENGTH) {
      if (!item.text.includes(search)) {
        continue; // recette suivante
      }
    }
    // Les tags
    if (!matchesAllTags(item, tags)) {
      continue;
    }
    // La recette est gardée
    results.push(item.recipe);
  }

  return results;
}
