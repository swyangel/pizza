import { expect, test } from "@playwright/test";

test.describe("Fluxo A: Montar pizza (E2E)", () => {
  test("A4: Calabresa + Portuguesa com borda aparece no carrinho a R$ 56,00 (R2, R3)", async ({ page }) => {
    await page.goto("/");

    await page.getByLabel(/Calabresa/).check();
    await page.getByLabel(/Portuguesa/).check();
    await page.getByLabel(/Borda recheada/).check();
    await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();

    await page.getByRole("link", { name: /Carrinho/ }).click();

    const item = page.locator("#pizzas li").first();
    await expect(item).toContainText("Calabresa");
    await expect(item).toContainText("Portuguesa");
    await expect(item).toContainText("borda recheada");
    await expect(item).toContainText("R$ 56,00");
  });
});