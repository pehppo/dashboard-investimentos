import { describe, expect, it } from "vitest";

import { formatBRL, formatDate, formatPercent, parseDate } from "@/lib/format";

// O Intl usa um espaço especial (U+00A0) entre "R$" e o número; normalizamos para comparar.
const espacos = (texto: string) => texto.replace(/\s/g, " ");

describe("formatBRL", () => {
  it("formata em reais, com ponto de milhar e vírgula decimal", () => {
    expect(espacos(formatBRL(1234.5))).toBe("R$ 1.234,50");
  });
});

describe("formatPercent", () => {
  it("usa duas casas decimais", () => {
    expect(espacos(formatPercent(0.1234))).toBe("12,34%");
  });
});

describe("formatDate", () => {
  it("mostra a mesma data que está no banco, em qualquer fuso horário", () => {
    // Os testes rodam em America/Sao_Paulo (veja vitest.config.ts), onde o bug aparecia
    expect(formatDate("2026-01-15")).toBe("15/01/2026");
  });

  it("aceita objetos Date", () => {
    expect(formatDate(new Date(2026, 0, 15))).toBe("15/01/2026");
  });

  it("interpreta datas sem hora como data local", () => {
    const data = parseDate("2026-12-31");
    expect([data.getFullYear(), data.getMonth(), data.getDate()]).toEqual([2026, 11, 31]);
  });
});
