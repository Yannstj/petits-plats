export class SearchBar {
  private input: HTMLInputElement;
  private onSearch: (query: string) => void;

  constructor(input: HTMLInputElement, onSearch: (query: string) => void) {
    this.input = input;
    this.onSearch = onSearch;

    this.input.addEventListener("input", () => this.onSearch(this.input.value));
    this.input.form?.addEventListener("submit", (event) => {
      event.preventDefault();
      this.onSearch(this.input.value);
    });
  }
}
