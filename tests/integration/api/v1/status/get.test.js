import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e o estado do banco de dados", async () => {
    const before = Date.now();
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const after = Date.now();

    expect(response.status).toBe(200);

    const body = await response.json();

    const updatedAt = new Date(body.updated_at);
    expect(body.updated_at).toBe(updatedAt.toISOString());
    expect(updatedAt.getTime()).toBeGreaterThanOrEqual(before - 1000);
    expect(updatedAt.getTime()).toBeLessThanOrEqual(after + 1000);

    expect(body.dependencies.database).toEqual({
      version: "19.0",
      max_connections: 100,
      opened_connections: 1,
    });
  });

  test("não fica em cache: cada requisição traz uma data nova", async () => {
    const first = await (await fetch(`${baseUrl}/api/v1/status`)).json();
    await new Promise((resolve) => setTimeout(resolve, 10));
    const second = await (await fetch(`${baseUrl}/api/v1/status`)).json();

    expect(second.updated_at).not.toBe(first.updated_at);
  });
});

describe("GET /api/v1/status (erro proposital)", () => {
  test("responde a requisição", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
