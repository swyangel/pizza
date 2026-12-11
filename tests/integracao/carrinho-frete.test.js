import request from "supertest";
import { beforeEach, describe, expect, test } from "vitest";
import { criarApp } from "../../src/app.js";

describe("Fluxo B: Carrinho e frete (integração)", () => {
  let app;
  beforeEach(() => {
    app = criarApp();
  });

  test("B3: POST /api/pedidos com 11 pizzas devolve 400 (R4)", async () => {
    const pizzas = Array.from({ length: 11 }, () => ({
      sabores: [1],
      borda: false,
    }));

    const res = await request(app)
      .post("/api/pedidos")
      .send({
        telefone: "51999999999",
        pizzas,
      });

    expect(res.status).toBe(400);
  });
});