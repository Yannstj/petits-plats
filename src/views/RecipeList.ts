import type { Recipe } from "../types";
import { RecipeCard } from "./RecipeCard";

export class RecipeList {
  private container: HTMLElement;

  constructor(container: HTMLElement) {
    this.container = container;
  }

  private cards = new Map<number, HTMLElement>();

  // Les cartes sont créées une seule fois ...
  render(recipes: Recipe[]): void {
    this.cards = new Map(
      recipes.map((recipe) => [recipe.id, new RecipeCard(recipe).render()]),
    );
    this.container.replaceChildren(...this.cards.values());
  }

  // ... puis simplement masquées/affichées (pas de reconstruction du DOM).
  show(visibleIds: Set<number>): void {
    this.cards.forEach((card, id) => {
      card.hidden = !visibleIds.has(id);
    });
  }
}
