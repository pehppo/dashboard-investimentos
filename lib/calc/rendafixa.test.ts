import { describe, expect, it } from "vitest";

import {
  annualizeDailyRate,
  estimateRendaFixaValue,
  yearsBetween,
  type RendaFixaRates,
} from "@/lib/calc/rendafixa";

const taxas: RendaFixaRates = { cdiAnnualPct: 10, selicAnnualPct: 11, ipca12mPct: 4 };

// Um ativo de R$ 1.000 por 2 anos (365,25 dias por ano)
const base = { principal: 1000, purchaseDate: "2024-01-01", maturityDate: "2026-01-01" };

describe("yearsBetween", () => {
  it("conta os anos entre duas datas", () => {
    expect(yearsBetween("2024-01-01", "2026-01-01")).toBeCloseTo(731 / 365.25, 10);
  });

  it("nunca devolve número negativo", () => {
    expect(yearsBetween("2026-01-01", "2024-01-01")).toBe(0);
  });
});

describe("annualizeDailyRate", () => {
  it("anualiza a taxa diária com 252 dias úteis", () => {
    // 0,0378% ao dia ≈ 10% ao ano
    expect(annualizeDailyRate(0.0378)).toBeCloseTo(9.98, 1);
  });
});

describe("estimateRendaFixaValue", () => {
  const anos = yearsBetween(base.purchaseDate, base.maturityDate);

  it("prefixado: juros compostos sobre a taxa contratada", () => {
    const valor = estimateRendaFixaValue({ ...base, indexador: "prefixado", indexadorRate: 0.12 }, taxas);
    expect(valor).toBeCloseTo(1000 * 1.12 ** anos, 6);
  });

  it("% do CDI: 110% de um CDI de 10% rende 11% ao ano", () => {
    const valor = estimateRendaFixaValue({ ...base, indexador: "cdi_pct", indexadorRate: 1.1 }, taxas);
    expect(valor).toBeCloseTo(1000 * 1.11 ** anos, 6);
  });

  it("% da Selic usa a taxa Selic", () => {
    const valor = estimateRendaFixaValue({ ...base, indexador: "selic_pct", indexadorRate: 1 }, taxas);
    expect(valor).toBeCloseTo(1000 * 1.11 ** anos, 6);
  });

  it("IPCA+: inflação composta vezes o spread", () => {
    const valor = estimateRendaFixaValue({ ...base, indexador: "ipca_mais", indexadorRate: 0.06 }, taxas);
    expect(valor).toBeCloseTo(1000 * 1.04 ** anos * 1.06 ** anos, 6);
  });

  it("sem data de vencimento não há projeção", () => {
    const valor = estimateRendaFixaValue(
      { ...base, maturityDate: null, indexador: "prefixado", indexadorRate: 0.12 },
      taxas,
    );
    expect(valor).toBeNull();
  });

  it("sem a taxa do indexador (ex.: Banco Central fora do ar) não inventa valor", () => {
    const semCdi = { ...taxas, cdiAnnualPct: null };
    expect(estimateRendaFixaValue({ ...base, indexador: "cdi_pct", indexadorRate: 1 }, semCdi)).toBeNull();
  });
});
