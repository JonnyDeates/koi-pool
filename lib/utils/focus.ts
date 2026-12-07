/** Moves focus to the nth focusable child of an element's parent (for arrow-key groups). */
export const focusSibling = (element: HTMLElement, index: number) =>
  (element.parentElement?.children[index] as HTMLElement | undefined)?.focus();

/** Arrow key → step (-1 / +1), or 0 for other keys. */
export const arrowStep = (key: string, vertical = false) =>
  key === "ArrowRight" || (vertical && key === "ArrowDown") ? 1 : key === "ArrowLeft" || (vertical && key === "ArrowUp") ? -1 : 0;
