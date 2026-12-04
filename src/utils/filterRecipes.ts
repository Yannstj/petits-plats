import type { Recipe, Tag } from "../types";
import { MIN_QUERY_LENGTH } from "./search";
import { normalize } from "./text";

// Données normalisées calculées une seule fois par recette :
// le filtrage ne refait plus de normalize() à chaque frappe.
interface IndexedRecipe {
  recipe: Recipe;
  text: string;
  ingredients: Set<string>;
  appliance: string;
  ustensils: Set<string>;
}

export function buildIndex(recipes: Recipe[]): IndexedRecipe[] {
  return recipes.map((recipe) => {
    const ingredients = new Set(
      recipe.ingredients.map(({ ingredient }) => normalize(ingredient)),
    );
    return {
      recipe,
      text: [normalize(recipe.name), normalize(recipe.description), ...ingredients].join("\n"),
      ingredients,
      appliance: normalize(recipe.appliance),
      ustensils: new Set(recipe.ustensils.map(normalize)),
    };
  });
}

function matchesTag(item: IndexedRecipe, { type, value }: Tag): boolean {
  const key = normalize(value);
  if (type === "ingredients") return item.ingredients.has(key);
  if (type === "ustensils") return item.ustensils.has(key);
  return item.appliance === key;
}

export function filterRecipes(
  index: IndexedRecipe[],
  query: string,
  tags: Tag[],
): Recipe[] {
  const needle = normalize(query);
  const hasQuery = needle.length >= MIN_QUERY_LENGTH;

  return index
    .filter(
      (item) =>
        (!hasQuery || item.text.includes(needle)) &&
        tags.every((tag) => matchesTag(item, tag)),
    )
    .map(({ recipe }) => recipe);
}
