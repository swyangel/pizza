import { describe, expect, test } from "vitest";
import { calcularFrete } from "../../src/regras.js";

describe("Fluxo B: Carrinho e frete (unitário)", () => {
  test("B1: subtotal de R$ 79,99 paga frete de R$ 8,00 (R5)", () => {
    expect(calcularFrete(7999)).toBe(800);
  });

  test("B2: subtotal de exatamente R$ 80,00 tem frete grátis (R5)", () => {
    expect(calcularFrete(8000)).toBe(0);
  });
});