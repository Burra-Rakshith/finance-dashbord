import { motion } from "framer-motion";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingDown, TrendingUp } from "lucide-react";
import { useMemo } from "react";
import { useFinance } from "../hooks/useFinance";
import { formatCurrency } from "../utils/formatCurrency";
import { monthlyIncomeExpense } from "../utils/monthlyTrend";
import { expensesByCategory } from "../utils/transactionHelpers";

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { dataKey: string; value: number; color: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm shadow-lg">
      <p className="mb-1 font-medium text-foreground">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="font-mono text-xs text-muted">
          <span style={{ color: p.color }}>{p.dataKey === "income" ? "Income" : "Expense"}: </span>
          {formatCurrency(p.value)}
        </p>
      ))}
    </div>
  );
}

export function Analytics() {
  const { transactions, totalExpense, balance } = useFinance();

  const trend = useMemo(() => monthlyIncomeExpense(transactions), [transactions]);
  const topExpenseCategories = useMemo(() => expensesByCategory(transactions).slice(0, 5), [transactions]);

  const avgExpense =
    trend.length > 0 ? trend.reduce((s, m) => s + m.expense, 0) / trend.length : 0;
  const avgIncome =
    trend.length > 0 ? trend.reduce((s, m) => s + m.income, 0) / trend.length : 0;

  return (
    <div className="mx-auto max-w-[1400px] space-y-8">
      <p className="max-w-2xl text-sm text-muted md:text-base">
        Monthly cash flow and where your spending concentrates. All figures use your current transaction list.
      </p>

      <div className="grid gap-4 sm:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-border bg-surface-elevated p-5 shadow-sm"
        >
          <p className="text-sm font-medium text-muted">Net position</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-foreground">{formatCurrency(balance)}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="rounded-2xl border border-border bg-surface-elevated p-5 shadow-sm"
        >
          <div className="flex items-center gap-2 text-sm font-medium text-muted">
            <TrendingUp className="h-4 w-4 text-[var(--color-income)]" />
            Avg. monthly income
          </div>
          <p className="mt-1 font-mono text-2xl font-semibold text-[var(--color-income)]">
            {formatCurrency(avgIncome)}
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-border bg-surface-elevated p-5 shadow-sm"
        >
          <div className="flex items-center gap-2 text-sm font-medium text-muted">
            <TrendingDown className="h-4 w-4 text-[var(--color-expense)]" />
            Avg. monthly expense
          </div>
          <p className="mt-1 font-mono text-2xl font-semibold text-[var(--color-expense)]">
            {formatCurrency(avgExpense)}
          </p>
        </motion.div>
      </div>

      <section className="rounded-2xl border border-border bg-surface-elevated p-5 shadow-sm">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-foreground">Income vs expense by month</h2>
          <p className="text-sm text-muted">Based on transaction dates in your dataset</p>
        </div>
        <div className="h-[320px] w-full min-w-0">
          {trend.length === 0 ? (
            <div className="flex h-full items-center justify-center text-sm text-muted">
              Add transactions to see a trend.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: "var(--color-muted)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "var(--color-muted)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `₹${Number(v).toLocaleString("en-IN")}`}
                />
                <Tooltip content={<ChartTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: 12 }}
                  formatter={(value) => (value === "income" ? "Income" : "Expense")}
                />
                <Line
                  type="monotone"
                  dataKey="income"
                  stroke="var(--color-income)"
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                  animationDuration={600}
                />
                <Line
                  type="monotone"
                  dataKey="expense"
                  stroke="var(--color-expense)"
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                  animationDuration={600}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-surface-elevated p-5 shadow-sm">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-foreground">Top expense categories</h2>
          <p className="text-sm text-muted">Share of total spending (all time)</p>
        </div>
        {topExpenseCategories.length === 0 ? (
          <p className="text-sm text-muted">No expenses recorded yet.</p>
        ) : (
          <ul className="space-y-3">
            {topExpenseCategories.map((c, i) => {
              const pct =
                totalExpense > 0 ? Math.round((c.value / totalExpense) * 1000) / 10 : 0;
              return (
                <li key={c.name} className="flex items-center gap-3">
                  <span className="w-6 text-xs font-medium text-muted">{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-2 text-sm">
                      <span className="font-medium text-foreground">{c.name}</span>
                      <span className="font-mono text-muted">{formatCurrency(c.value)}</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="h-full rounded-full bg-brand-500"
                      />
                    </div>
                  </div>
                  <span className="w-12 text-right text-xs text-muted">{pct}%</span>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
