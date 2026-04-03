import type { Transaction } from "../types";
import { formatShortDate } from "./formatCurrency";

export type BalancePoint = {
  key: string;
  label: string;
  balance: number;
};

/** Daily closing balance over time (chronological). */
export function dailyBalanceTrend(transactions: Transaction[]): BalancePoint[] {
  const dayDelta = new Map<string, number>();
  for (const t of transactions) {
    const delta = t.type === "income" ? t.amount : -t.amount;
    dayDelta.set(t.date, (dayDelta.get(t.date) ?? 0) + delta);
  }
  const sortedDays = [...dayDelta.keys()].sort();
  let running = 0;
  return sortedDays.map((key) => {
    running += dayDelta.get(key) ?? 0;
    return {
      key,
      label: formatShortDate(key),
      balance: running,
    };
  });
}
