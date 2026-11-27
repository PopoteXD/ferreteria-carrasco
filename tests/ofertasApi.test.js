import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

describe("ofertas de la tienda", () => {
  it("la carga inicial pide las ofertas vigentes y no el listado de administracion", async () => {
    vi.stubEnv("VITE_API_BASE_URL", "http://localhost:8081");
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => [],
    });
    vi.stubGlobal("fetch", fetchMock);
    vi.resetModules();

    const { listarOfertasVigentesApi } = await import("../src/services/ofertasApi");
    await listarOfertasVigentesApi();

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:8081/api/v1/ofertas/vigentes",
      expect.objectContaining({ headers: {} }),
    );
  });
});
