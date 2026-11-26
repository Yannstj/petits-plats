export interface Ingredient {
  ingredient: string;
  quantity?: number;
  unit?: string;
}

export interface Recipe {
  id: number;
  image: string;
  name: string;
  servings: number;
  ingredients: Ingredient[];
  time: number;
  description: string;
  appliance: string;
  ustensils: string[];
}

export type FilterType = "ingredients" | "appliances" | "ustensils";

export interface Tag {
  type: FilterType;
  value: string;
}
