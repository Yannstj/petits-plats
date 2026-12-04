export class EmptyState {
  private element: HTMLElement;

  constructor(element: HTMLElement) {
    this.element = element;
  }

  render(isEmpty: boolean, query: string): void {
    this.element.hidden = !isEmpty;
    if (!isEmpty) return;

    const subject = query.trim() ? `« ${query.trim()} »` : "ces critères";
    this.element.textContent = `Aucune recette ne contient ${subject}. Vous pouvez chercher « tarte aux pommes », « poisson », etc.`;
  }
}
