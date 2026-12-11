// The basket widget: Unit 2's basket model drawn on the page, changed by
// delegated listeners, and telling the page what happened.
import {
  addItem,
  emptyBasket,
  type Basket,
  type BasketResult,
} from "../basket/basket.ts";
import { priceIndex, totals } from "../basket/totals.ts";
import type { Product } from "../model/catalogue.ts";
import { findParts, renderBasket } from "./basket-view.ts";
import { renderCatalogue } from "./catalogue.ts";
import type { BasketChange } from "./change.ts";

export function mountBasketWidget(
  root: HTMLElement,
  products: readonly Product[],
  start: Basket = emptyBasket,
) {
  // #region state
  const parts = findParts(root);
  const byId = new Map(products.map((p) => [p.id, p]));
  const prices = priceIndex(products);
  let basket = start;
  renderCatalogue(parts.catalogue, products);
  renderBasket(parts, basket, products);

  const tell = (detail: BasketChange) =>
    root.dispatchEvent(new CustomEvent("basketchange", { detail }));
  // keep a model result, redraw, then tell the page what happened
  function commit(
    result: BasketResult,
    name: string,
    change: (total: number) => BasketChange,
  ): void {
    if (!result.ok) {
      tell({ kind: "refused", name, error: result.error });
      return;
    }
    basket = result.basket;
    renderBasket(parts, basket, products);
    tell(change(totals(basket, prices).total));
  }
  // #endregion state

  // #region submit
  // ONE listener for every product form, on their common ancestor
  parts.catalogue.addEventListener("submit", (event) => {
    event.preventDefault(); // the default action would reload the page
    const form = event.target as HTMLFormElement;
    const product = byId.get(form.closest("li")?.dataset.productId ?? "");
    if (product === undefined) return;
    const input = form.elements.namedItem("quantity") as HTMLInputElement;
    const quantity = input.valueAsNumber; // NaN when the box is empty
    const { name } = product;
    commit(addItem(basket, product, quantity), name, (total) => ({
      kind: "added", name, quantity, total,
    }));
  });
  // #endregion submit
  return { basket: () => basket, parts };
}
