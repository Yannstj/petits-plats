import type { Recipe } from "../types";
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
