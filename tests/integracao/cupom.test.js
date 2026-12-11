import request from "supertest";
import { beforeEach, describe, expect, test } from "vitest";
import { criarApp } from "../../src/app.js";

describe("Fluxo C: Cupom (integração)", () => {
  let app;
  beforeEach(() => {
    app = criarApp();
  });

  test("C2: POST /api/pedidos com o cupom PIZZA50 devolve 400", async () => {
    const res = await request(app)
      .post("/api/pedidos")
      .send({
        telefone: "51999990000",
        pizzas: [{ sabores: [1], borda: false }],
        cupom: "PIZZA50", 
      });

    expect(res.status).toBe(400);
  });

  test("C3: o mesmo telefone não usa PIZZA10 duas vezes; outro telefone pode usar", async () => {
  const primeiroPedido = await request(app)
    .post("/api/pedidos")
    .send({
      telefone: "51999990000",
      pizzas: [{ sabores: [1], borda: false }],
      cupom: "PIZZA10",
    });

  expect(primeiroPedido.status).toBe(201);

  const segundoPedido = await request(app)
    .post("/api/pedidos")
    .send({
      telefone: "51999990000",
      pizzas: [{ sabores: [1], borda: false }],
      cupom: "PIZZA10",
    });

  expect(segundoPedido.status).toBe(409);

  const pedidoOutroTelefone = await request(app)
    .post("/api/pedidos")
    .send({
      telefone: "51988880000",
      pizzas: [{ sabores: [1], borda: false }],
      cupom: "PIZZA10",
    });

  expect(pedidoOutroTelefone.status).toBe(201);
});
});