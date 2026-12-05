export function formatBRL(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function formatPercent(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "percent",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

// Datas sem hora vindas do banco ("2026-01-15", colunas do tipo date) são lidas como data local.
// new Date("2026-01-15") seria meia-noite em UTC, que no horário de Brasília ainda é o dia 14.
const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/;

export function parseDate(value: string | Date): Date {
  if (value instanceof Date) return value;
  const match = DATE_ONLY.exec(value);
  if (match) {
    const [, year, month, day] = match;
    return new Date(Number(year), Number(month) - 1, Number(day));
  }
  return new Date(value);
}

export function formatDate(value: string | Date) {
  return new Intl.DateTimeFormat("pt-BR").format(parseDate(value));
}
