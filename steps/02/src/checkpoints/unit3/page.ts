// Load basket.html and its stylesheet into jsdom (Unit 3 checkpoints).
// Step 6 adds mountPage, which also mounts the widget.
import type { Basket } from "../../basket/basket.ts";
import { readProjectFile, showPage } from "../helpers.ts";
import { product, seedOrders } from "../unit2/seed.ts";

export const ndole = product("Ndolè plantain");
export const plantain = product("Régime de plantain");
export const tomates = product("Tomates");
// Clarisse's seed order: 2 x Ndolè plantain, 1 x Régime de plantain
export const clarisse: Basket = seedOrders()[0]!.items.map((item) => ({
  productId: item.product_id,
  quantity: item.quantity,
}));

export function loadPage(): void {
  showPage(readProjectFile("basket.html"));
  const style = document.createElement("style"); // jsdom applies it
  style.textContent = readProjectFile("public/basket.css");
  document.head.append(style);
}
