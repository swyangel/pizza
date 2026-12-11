import { expect, test } from "@playwright/test";

test.describe("Fluxo D: Status e cancelamento (E2E)", () => {
  test("D4: fazer um pedido pela tela e cancelar: status cancelado e o botão some (R10)", async ({ page }) => {
    await page.goto("/");

    await page.getByLabel(/Muçarela/).check();
    await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();

    await page.getByRole("link", { name: /Carrinho/ }).click();

    await page.getByLabel("Telefone").fill("51966660000");

    await page.getByRole("button", { name: /Confirmar pedido/ }).click();

    await expect(page).toHaveURL(/pedido\.html\?id=/);

    await expect(page.getByText("recebido", { exact: true })).toBeVisible();

    await page.getByRole("button", { name: /Cancelar pedido/ }).click();

    await expect(page.getByText("cancelado", { exact: true })).toBeVisible();

    await expect(
      page.getByRole("button", { name: /Cancelar pedido/ }),
    ).toHaveCount(0);
  });
});