import type { Tag } from "../types";

export class TagList {
  private container: HTMLElement;
  private onRemove: (tag: Tag) => void;

  constructor(container: HTMLElement, onRemove: (tag: Tag) => void) {
    this.container = container;
    this.onRemove = onRemove;
  }

  render(tags: Tag[]): void {
    this.container.replaceChildren(...tags.map((tag) => this.createTag(tag)));
  }

  private createTag(tag: Tag): HTMLElement {
    const item = document.createElement("div");
    item.className =
      "flex items-center gap-4 rounded-xl bg-primary px-4 py-3 text-sm";
    item.textContent = tag.value;

    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", `Retirer ${tag.value}`);
    button.innerHTML = `
      <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>`;
    button.addEventListener("click", () => this.onRemove(tag));

    item.appendChild(button);
    return item;
  }
}
