import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingUp } from "lucide-react";
import { useMemo } from "react";
import { useFinance } from "../../hooks/useFinance";
import { dailyBalanceTrend } from "../../utils/balanceTrend";
import { formatCurrency, formatCurrencyAxis } from "../../utils/formatCurrency";

function TooltipBody({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  return (
    <div className="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm shadow-lg">
      <p className="font-medium text-foreground">{label}</p>
      <p className="font-mono text-muted">Balance {formatCurrency(p.value)}</p>
    </div>
  );
}

export function BalanceTrendChart() {
  const { transactions } = useFinance();
  const data = useMemo(() => dailyBalanceTrend(transactions), [transactions]);

  return (
    <section className="rounded-2xl border border-border bg-surface-elevated p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-brand-500" />
            <h2 className="text-base font-semibold text-foreground">Balance trend</h2>
          </div>
          <p className="text-sm text-muted">Cumulative net balance over time (daily closing)</p>
        </div>
      </div>
      <div className="h-[280px] w-full min-w-0">
        {data.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-muted">
            Add transactions to see your balance trend.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="balanceFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.52 0.2 250)" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="oklch(0.52 0.2 250)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fill: "var(--color-muted)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                interval="preserveStartEnd"
              />
              <YAxis
                tick={{ fill: "var(--color-muted)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => formatCurrencyAxis(Number(v))}
              />
              <Tooltip content={<TooltipBody />} />
              <Area
                type="monotone"
                dataKey="balance"
                stroke="var(--color-brand-500)"
                strokeWidth={2}
                fill="url(#balanceFill)"
                animationDuration={700}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
