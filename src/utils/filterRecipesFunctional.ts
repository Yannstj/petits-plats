import type { Recipe, Tag } from "../types";
import type { buildIndex } from "./filterRecipes";
import { matchesTag } from "./matchesTag";
import { MIN_QUERY_LENGTH } from "../constants"; // vaut 3
import { normalize } from "./text";

type Index = ReturnType<typeof buildIndex>;

export function filterRecipesFunctional(
  index: Index,
  query: string,
  tags: Tag[],
): Recipe[] {
  const search = normalize(query);
  const hasSearch = search.length >= MIN_QUERY_LENGTH;

  return index
    .filter((item) => !hasSearch || item.text.includes(search))
    //entre les tags : every s'arrête au premier tag qui ne correspond pas
    .filter((item) => tags.every((tag) => matchesTag(item, tag)))
    // l'index enveloppe chaque recette : on renvoie les Recipe d'origine
    .map((item) => item.recipe);
}
