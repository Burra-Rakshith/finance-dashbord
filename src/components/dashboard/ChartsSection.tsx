import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useMemo } from "react";
import { useFinance } from "../../hooks/useFinance";
import { expensesByCategory } from "../../utils/transactionHelpers";
import { formatCurrency, formatCurrencyAxis } from "../../utils/formatCurrency";

const PIE_COLORS = ["var(--color-income)", "var(--color-expense)"];
const BAR_COLORS = [
  "oklch(0.55 0.18 250)",
  "oklch(0.58 0.16 280)",
  "oklch(0.55 0.15 200)",
  "oklch(0.6 0.14 30)",
  "oklch(0.55 0.14 145)",
  "oklch(0.58 0.12 60)",
  "oklch(0.52 0.12 320)",
  "oklch(0.5 0.08 250)",
];

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number; name?: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  return (
    <div className="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm shadow-lg">
      <p className="font-medium text-foreground">{label ?? p.name}</p>
      <p className="font-mono text-muted">{formatCurrency(p.value)}</p>
    </div>
  );
}

export function ChartsSection() {
  const { transactions, totalIncome, totalExpense } = useFinance();

  const pieData = useMemo(
    () => [
      { name: "Income", value: totalIncome },
      { name: "Expenses", value: totalExpense },
    ],
    [totalIncome, totalExpense],
  );

  const barData = useMemo(() => expensesByCategory(transactions), [transactions]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="rounded-2xl border border-border bg-surface-elevated p-5 shadow-sm">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-foreground">Income vs expenses</h2>
          <p className="text-sm text-muted">Share of total flow</p>
        </div>
        <div className="h-[280px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={68}
                outerRadius={100}
                paddingAngle={2}
                animationDuration={600}
              >
                {pieData.map((_, i) => (
                  <Cell key={pieData[i].name} fill={PIE_COLORS[i % PIE_COLORS.length]} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap justify-center gap-4 text-sm">
          {pieData.map((d, i) => (
            <div key={d.name} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: PIE_COLORS[i] }} />
              <span className="text-muted">{d.name}</span>
              <span className="font-mono font-medium text-foreground">{formatCurrency(d.value)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-surface-elevated p-5 shadow-sm">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-foreground">Spending by category</h2>
          <p className="text-sm text-muted">Expense breakdown</p>
        </div>
        <div className="h-[280px] w-full min-w-0">
          {barData.length === 0 ? (
            <div className="flex h-full items-center justify-center text-sm text-muted">No expense data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "var(--color-muted)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  angle={-25}
                  textAnchor="end"
                  height={70}
                />
                <YAxis
                  tick={{ fill: "var(--color-muted)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => formatCurrencyAxis(Number(v))}
                />
                <Tooltip
                  cursor={{ fill: "color-mix(in oklch, var(--color-brand-500) 8%, transparent)" }}
                  content={<ChartTooltip />}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} animationDuration={600}>
                  {barData.map((_, i) => (
                    <Cell key={barData[i].name} fill={BAR_COLORS[i % BAR_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </section>
    </div>
  );
}
