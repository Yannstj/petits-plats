import "./style.css";
import recipes from "./data/recipes";
import type { FilterType, Tag } from "./types";
import { RecipeList } from "./views/RecipeList";
import { RecipeCounter } from "./views/RecipeCounter";
import { FilterDropdown } from "./views/FilterDropdown";
import { TagList } from "./views/TagList";
import { SearchBar } from "./views/SearchBar";
import { EmptyState } from "./views/EmptyState";
import { buildIndex } from "./utils/filterRecipes";
import { filterRecipesLoops } from "./utils/filterRecipesLoops";
import {
  getAppliances,
  getIngredients,
  getUstensils,
} from "./utils/filterOptions";

let query = "";
let selectedTags: Tag[] = [];
const index = buildIndex(recipes);

const list = new RecipeList(document.querySelector<HTMLElement>("#recipes")!);
const counter = new RecipeCounter(
  document.querySelector<HTMLElement>("#recipe-count")!,
);
const emptyState = new EmptyState(
  document.querySelector<HTMLElement>("#no-results")!,
);
const tagList = new TagList(
  document.querySelector<HTMLElement>("#tags")!,
  (tag) => {
    selectedTags = selectedTags.filter(
      (t) => !(t.type === tag.type && t.value === tag.value),
    );
    render();
  },
);

function createDropdown(id: string, label: string, type: FilterType) {
  return new FilterDropdown(
    document.querySelector<HTMLElement>(id)!,
    label,
    (value) => {
      selectedTags = [...selectedTags, { type, value }];
      render();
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

function render(): void {
  const results = filterRecipesLoops(index, query, selectedTags);

  list.show(new Set(results.map((recipe) => recipe.id)));
  counter.render(results.length);
  emptyState.render(results.length === 0, query);

  // Les items proposés ne viennent que des recettes encore affichées.
  dropdowns.ingredients.setItems(
    availableItems("ingredients", getIngredients(results)),
  );
  dropdowns.appliances.setItems(
    availableItems("appliances", getAppliances(results)),
  );
  dropdowns.ustensils.setItems(
    availableItems("ustensils", getUstensils(results)),
  );
  tagList.render(selectedTags);
}

new SearchBar(document.querySelector<HTMLInputElement>("#search")!, (value) => {
  query = value;
  render();
});

list.render(recipes);
render();
