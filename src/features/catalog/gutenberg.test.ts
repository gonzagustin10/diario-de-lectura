import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { CatalogError } from "./provider";
import { GutenbergApiProvider, displayAuthor } from "./gutenberg";

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

const quijote = {
  id: 2000,
  title: "Don Quijote",
  authors: [{ id: 1, name: "Cervantes Saavedra, Miguel de" }],
  subjects: ["Spain -- Fiction"],
  cover_image: "https://www.gutenberg.org/cache/epub/2000/pg2000.cover.medium.jpg",
};

describe("displayAuthor", () => {
  it("da vuelta 'Apellido, Nombre'", () => {
    expect(displayAuthor("Cervantes Saavedra, Miguel de")).toBe("Miguel de Cervantes Saavedra");
  });
  it("deja intacto un nombre sin coma", () => {
    expect(displayAuthor("Anonymous")).toBe("Anonymous");
  });
});

describe("GutenbergApiProvider", () => {
  beforeEach(() => {
    process.env.RAPIDAPI_KEY = "test-key";
    process.env.RAPIDAPI_HOST = "example.p.rapidapi.com";
  });
  afterEach(() => vi.unstubAllGlobals());

  it("normaliza los resultados y manda la clave solo en los headers", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ next: "https://x/next", results: [quijote] }));
    vi.stubGlobal("fetch", fetchMock);

    const page = await new GutenbergApiProvider().search("quijote-1");

    expect(page.hasNext).toBe(true);
    expect(page.results[0]).toMatchObject({
      sourceId: "2000",
      title: "Don Quijote",
      authors: ["Miguel de Cervantes Saavedra"],
      coverUrl: "https://www.gutenberg.org/cache/epub/2000/pg2000.cover.medium.jpg",
    });
    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).not.toContain("test-key");
    expect(init.headers["X-RapidAPI-Key"]).toBe("test-key");
  });

  it("descarta portadas que no son de gutenberg.org", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        jsonResponse({ next: null, results: [{ ...quijote, cover_image: "https://evil.example/x.jpg" }] }),
      ),
    );
    const page = await new GutenbergApiProvider().search("portada-ajena");
    expect(page.results[0].coverUrl).toBeNull();
  });

  it("ignora resultados mal formados sin romper", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(jsonResponse({ next: null, results: [{ nope: true }, quijote] })),
    );
    const page = await new GutenbergApiProvider().search("mal-formado");
    expect(page.results).toHaveLength(1);
  });

  it("traduce el límite por minuto (429)", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse({ message: "rate" }, 429)));
    await expect(new GutenbergApiProvider().search("limite")).rejects.toMatchObject({ code: "rate_limited" });
  });

  it("falla con claridad si la API cae o responde basura", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network")));
    await expect(new GutenbergApiProvider().search("caida")).rejects.toBeInstanceOf(CatalogError);

    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse({ otra: "cosa" })));
    await expect(new GutenbergApiProvider().search("basura")).rejects.toMatchObject({ code: "bad_response" });
  });

  it("cachea la misma búsqueda para cuidar la cuota", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ next: null, results: [quijote] }));
    vi.stubGlobal("fetch", fetchMock);
    const provider = new GutenbergApiProvider();
    await provider.search("cache-me");
    await provider.search("cache-me");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("avisa si falta la clave", async () => {
    delete process.env.RAPIDAPI_KEY;
    await expect(new GutenbergApiProvider().search("sin-clave")).rejects.toMatchObject({ code: "not_configured" });
  });
});
