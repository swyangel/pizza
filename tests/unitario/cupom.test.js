import { describe, expect, test } from "vitest";
import { calcularDesconto } from "../../src/regras.js";

describe("Fluxo C: Cupom (unitário)", () => {
  test("C1: PIZZA10 num subtotal de R$ 90,00 dá R$ 9,00 de desconto", () => {
    expect(calcularDesconto("PIZZA10", 9000)).toBe(900);
  });
});