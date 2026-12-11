export function connectDeleteKey(lines: HTMLElement): void {
  lines.addEventListener("keydown", (event) => {
    if (event.key !== "Delete") return;
    if (!(event.target instanceof Element)) return;

    const li = event.target.closest("li");
    const removeButton = li?.querySelector<HTMLButtonElement>(
      '[data-action="remove"]',
    );
    removeButton?.click();
  });
}
