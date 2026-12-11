import request from "supertest";
import { beforeEach, describe, expect, test } from "vitest";
import { criarApp } from "../../src/app.js";

describe("Fluxo D: Status e cancelamento (integração)", () => {
  let app;

  beforeEach(() => {
    app = criarApp();
  });

  test("D2: cancelar um pedido recebido devolve 200 com status cancelado", async () => {
    const pedido = await request(app)
      .post("/api/pedidos")
      .send({
        telefone: "51999990000",
        pizzas: [{ sabores: [1], borda: false }],
      });

    expect(pedido.status).toBe(201);

    const cancelamento = await request(app)
      .post(`/api/pedidos/${pedido.body.id}/cancelar`);

    expect(cancelamento.status).toBe(200);
    expect(cancelamento.body.status).toBe("cancelado");
  });

  test("D3: cancelar um pedido que saiu para entrega devolve 409", async () => {
    const pedido = await request(app)
      .post("/api/pedidos")
      .send({
        telefone: "51988880000",
        pizzas: [{ sabores: [1], borda: false }],
      });

    expect(pedido.status).toBe(201);

    const preparando = await request(app)
      .post(`/api/pedidos/${pedido.body.id}/avancar`);

    expect(preparando.body.status).toBe("preparando");

    const saiu = await request(app)
      .post(`/api/pedidos/${pedido.body.id}/avancar`);

    expect(saiu.body.status).toBe("saiu");

    const cancelamento = await request(app)
      .post(`/api/pedidos/${pedido.body.id}/cancelar`);

    expect(cancelamento.status).toBe(409);
  });
});