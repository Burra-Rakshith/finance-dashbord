import type { Transaction } from "../types";

export type MonthPoint = {
  key: string;
  label: string;
  income: number;
  expense: number;
};

function monthLabel(yyyyMm: string): string {
  const [y, m] = yyyyMm.split("-").map(Number);
  return new Intl.DateTimeFormat("en-IN", { month: "short", year: "2-digit" }).format(
    new Date(y, (m ?? 1) - 1, 1),
  );
}

export function monthlyIncomeExpense(transactions: Transaction[]): MonthPoint[] {
  const map = new Map<string, { income: number; expense: number }>();
  for (const t of transactions) {
    const key = t.date.slice(0, 7);
    const cur = map.get(key) ?? { income: 0, expense: 0 };
    if (t.type === "income") cur.income += t.amount;
    else cur.expense += t.amount;
    map.set(key, cur);
  }
  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, v]) => ({
      key,
      label: monthLabel(key),
      income: v.income,
      expense: v.expense,
    }));
}
