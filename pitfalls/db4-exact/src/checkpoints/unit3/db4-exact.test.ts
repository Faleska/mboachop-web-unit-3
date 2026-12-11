import { screen } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { mountPage } from "./page.ts";

test("the status says exactly what we expect", async () => {
  mountPage();
  await userEvent.type(
    screen.getByRole("spinbutton", { name: "Quantity of Ndolè plantain" }),
    "{Backspace}2{Enter}",
  );
  expect(screen.getByRole("status").textContent).toBe(
    "2 Ndolè plantain added, total 3 500 FCFA",
  );
});
