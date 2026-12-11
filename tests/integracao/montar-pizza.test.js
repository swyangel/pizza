import request from "supertest";
import { beforeEach, describe, expect, test } from "vitest";
import { criarApp } from "../../src/app.js";

describe("Fluxo A: Montar pizza (integração)", () => {
  let app;
  beforeEach(() => {
    app = criarApp();
  });

  test("A3: POST /api/pedidos com uma pizza de 4 sabores devolve 400 (R1)", async () => {
    const res = await request(app)
      .post("/api/pedidos")
      .send({
        telefone: "51999999999",
        pizzas: [{ sabores: [1, 2, 3, 4], borda: false }],
      });

    expect(res.status).toBe(400);
  });
});