import { expect, test } from "@playwright/test";

test.describe("Fluxo B: Carrinho e frete (E2E)", () => {
  test("B4: Com 2 pizzas de Quatro queijos no carrinho, mostra Frete grátis e total R$ 104,00 (R5, R11)", async ({ page }) => {
    await page.goto("/");

    for (let i = 0; i < 2; i++) {
      await page.getByLabel(/Quatro queijos/i).check();
      await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();
    }

    await expect(page.locator("#contador")).toHaveText("2");
    await page.getByRole("link", { name: /Carrinho/ }).click();

    await expect(page.locator('[aria-labelledby="v-frete"]')).toContainText("Frete grátis");
    await expect(page.locator('[aria-labelledby="v-total"]')).toContainText("R$ 104,00");
  });
});