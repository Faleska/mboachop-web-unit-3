// What $() saves you from: querySelector may find nothing.
export function countProducts(): number {
  const list = document.querySelector("#catalogue");
  return list.children.length;
}
