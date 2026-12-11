import { describe, expect, test } from "vitest";
import { proximoStatus } from "../../src/regras.js";

describe("Fluxo D: Status e cancelamento (unitário)", () => {
  test("D1: proximoStatus segue recebido → preparando → saiu → entregue (R9)", () => {
    expect(proximoStatus("recebido")).toBe("preparando");
    expect(proximoStatus("preparando")).toBe("saiu");
    expect(proximoStatus("saiu")).toBe("entregue");
  });
});