import { describe, expect, it } from "vitest";
import { computeStreak, parseTags } from "./stats";

describe("computeStreak", () => {
  it("es 0 sin entradas", () => {
    expect(computeStreak([], "2026-12-26")).toBe(0);
  });
  it("cuenta días seguidos incluyendo hoy", () => {
    expect(computeStreak(["2026-12-26", "2026-12-25", "2026-12-24"], "2026-12-26")).toBe(3);
  });
  it("mantiene la racha si hoy todavía no escribiste", () => {
    expect(computeStreak(["2026-12-25", "2026-12-24"], "2026-12-26")).toBe(2);
  });
  it("se corta si falta un día", () => {
    expect(computeStreak(["2026-12-26", "2026-12-24"], "2026-12-26")).toBe(1);
  });
  it("es 0 si la última entrada fue hace más de un día", () => {
    expect(computeStreak(["2026-12-23"], "2026-12-26")).toBe(0);
  });
  it("cruza el cambio de mes y de año", () => {
    expect(computeStreak(["2027-01-01", "2026-12-31", "2026-12-30"], "2027-01-01")).toBe(3);
  });
  it("ignora fechas repetidas", () => {
    expect(computeStreak(["2026-12-26", "2026-12-26"], "2026-12-26")).toBe(1);
  });
});

describe("parseTags", () => {
  it("separa por comas y limpia", () => {
    expect(parseTags("Hábitos, memoria , ")).toEqual(["hábitos", "memoria"]);
  });
  it("acepta #hashtags", () => {
    expect(parseTags("#ideas #foco")).toEqual(["ideas", "foco"]);
  });
  it("une palabras con guion y quita repetidas", () => {
    expect(parseTags("toma de decisiones, Toma de decisiones")).toEqual(["toma-de-decisiones"]);
  });
  it("limita la cantidad", () => {
    expect(parseTags(Array.from({ length: 30 }, (_, i) => `t${i}`).join(",")).length).toBe(12);
  });
});
