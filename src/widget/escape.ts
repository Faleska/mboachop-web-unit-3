export function connectEscape(catalogue: HTMLElement): void {
  catalogue.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!(event.target instanceof HTMLInputElement)) return;
    if (event.target.name !== "quantity") return;

    event.target.value = "1";
    event.target.focus();
  });
}
