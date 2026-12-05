import { describe, expect, it } from "vitest";

import { safeNextPath } from "@/lib/redirect";

describe("safeNextPath", () => {
  it("aceita caminhos internos do app", () => {
    expect(safeNextPath("/renda-fixa")).toBe("/renda-fixa");
    expect(safeNextPath("/renda-variavel?ticker=PETR4")).toBe("/renda-variavel?ticker=PETR4");
  });

  it("usa o dashboard quando não há destino", () => {
    expect(safeNextPath(null)).toBe("/dashboard");
    expect(safeNextPath("")).toBe("/dashboard");
  });

  it("recusa destinos que levariam para fora do app", () => {
    expect(safeNextPath("https://site-falso.com")).toBe("/dashboard");
    expect(safeNextPath("//site-falso.com")).toBe("/dashboard");
    expect(safeNextPath("/\\site-falso.com")).toBe("/dashboard");
    expect(safeNextPath("@site-falso.com")).toBe("/dashboard");
  });
});
