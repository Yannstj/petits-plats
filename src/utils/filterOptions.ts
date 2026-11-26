import type { Recipe } from "../types";
import { capitalize, normalize } from "./text";

function uniqueSorted(values: string[]): string[] {
  const byKey = new Map<string, string>();
  for (const value of values) {
    const key = normalize(value);
    if (key && !byKey.has(key)) byKey.set(key, capitalize(value));
  }
  return [...byKey.entries()]
    .sort(([a], [b]) => a.localeCompare(b, "fr"))
    .map(([, value]) => value);
}

export function getIngredients(recipes: Recipe[]): string[] {
  return uniqueSorted(
    recipes.flatMap((recipe) => recipe.ingredients.map((i) => i.ingredient)),
  );
}

export function getAppliances(recipes: Recipe[]): string[] {
  return uniqueSorted(recipes.map((recipe) => recipe.appliance));
}

export function getUstensils(recipes: Recipe[]): string[] {
  return uniqueSorted(recipes.flatMap((recipe) => recipe.ustensils));
}
