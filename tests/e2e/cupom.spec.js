import { expect, test } from "@playwright/test";

test.describe("Fluxo C: Cupom (E2E)", () => {
  test("C4: pedido de 2 Quatro queijos com PIZZA10 mostra desconto R$ 10,40 e total R$ 93,60", async ({ page }) => {
    await page.goto("/");

    for (let i = 0; i < 2; i++) {
      await page.getByRole("checkbox", { name: /Quatro queijos/ }).check();
      await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();
    }

    await page.getByRole("link", { name: "Carrinho (2)" }).click();

    await page.getByLabel("Telefone").fill("51977770000");
    await page.getByLabel("Cupom").fill("PIZZA10");

    await page.getByRole("button", { name: /Confirmar pedido/ }).click();

    await expect(page.getByText("- R$ 10,40", { exact: true })).toBeVisible();

    await expect(page.getByText("R$ 93,60", { exact: true })).toBeVisible();
  });
});