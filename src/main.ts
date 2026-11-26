import "./style.css";
import recipes from "./data/recipes";
import type { FilterType, Tag } from "./types";
import { RecipeList } from "./views/RecipeList";
import { RecipeCounter } from "./views/RecipeCounter";
import { FilterDropdown } from "./views/FilterDropdown";
import { TagList } from "./views/TagList";
import {
  getAppliances,
  getIngredients,
  getUstensils,
} from "./utils/filterOptions";

let selectedTags: Tag[] = [];

const list = new RecipeList(document.querySelector<HTMLElement>("#recipes")!);
const counter = new RecipeCounter(
  document.querySelector<HTMLElement>("#recipe-count")!,
);
const tagList = new TagList(
  document.querySelector<HTMLElement>("#tags")!,
  (tag) => {
    selectedTags = selectedTags.filter(
      (t) => !(t.type === tag.type && t.value === tag.value),
    );
    renderFilters();
  },
);

function createDropdown(id: string, label: string, type: FilterType) {
  return new FilterDropdown(
    document.querySelector<HTMLElement>(id)!,
    label,
    (value) => {
      selectedTags = [...selectedTags, { type, value }];
      renderFilters();
    },
  );
}

const dropdowns: Record<FilterType, FilterDropdown> = {
  ingredients: createDropdown("#filter-ingredients", "Ingrédients", "ingredients"),
  appliances: createDropdown("#filter-appliances", "Appareils", "appliances"),
  ustensils: createDropdown("#filter-ustensils", "Ustensiles", "ustensils"),
};

function availableItems(type: FilterType, items: string[]): string[] {
  const selected = selectedTags
    .filter((tag) => tag.type === type)
    .map((tag) => tag.value);
  return items.filter((item) => !selected.includes(item));
}

function renderFilters(): void {
  dropdowns.ingredients.setItems(
    availableItems("ingredients", getIngredients(recipes)),
  );
  dropdowns.appliances.setItems(
    availableItems("appliances", getAppliances(recipes)),
  );
  dropdowns.ustensils.setItems(
    availableItems("ustensils", getUstensils(recipes)),
  );
  tagList.render(selectedTags);
}

list.render(recipes);
counter.render(recipes.length);
renderFilters();
