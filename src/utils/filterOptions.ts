import type { Recipe } from "../types";
import { capitalize, normalize } from "./text";

function uniqueSorted(values: string[]): string[] {
  // clé normalisée ("creme") -> libellé affiché ("Crème") :
  // on déduplique sur la clé, on affiche la valeur
  const byKey = new Map<string, string>();
  for (const value of values) {
    const key = normalize(value);
    // première occurrence gardée, chaînes vides ignorées
    if (key && !byKey.has(key)) byKey.set(key, capitalize(value));
  }
  return [...byKey.entries()]
    // tri sur la clé : "Éclair" se range à "e", pas après "z"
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
