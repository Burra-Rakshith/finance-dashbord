import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { useMemo } from "react";
import { useFinance } from "../../hooks/useFinance";
import { formatCurrency, formatShortDate } from "../../utils/formatCurrency";
import { CategoryBadge } from "../ui/CategoryBadge";

export function RecentActivity() {
  const { transactions } = useFinance();

  const recent = useMemo(() => {
    return [...transactions]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);
  }, [transactions]);

  return (
    <section className="rounded-2xl border border-border bg-surface-elevated p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <Clock className="h-4 w-4 text-brand-500" />
        <h2 className="text-base font-semibold text-foreground">Recent activity</h2>
      </div>
      {recent.length === 0 ? (
        <p className="text-sm text-muted">No recent transactions.</p>
      ) : (
        <ul className="space-y-3">
          {recent.map((t, i) => (
            <motion.li
              key={t.id}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-3 last:border-0 last:pb-0"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-foreground">{t.title}</p>
                <p className="text-xs text-muted">{formatShortDate(t.date)}</p>
              </div>
              <div className="flex items-center gap-2">
                <CategoryBadge category={t.category} type={t.type} />
                <span
                  className={`font-mono text-sm font-semibold tabular-nums ${
                    t.type === "income" ? "text-[var(--color-income)]" : "text-[var(--color-expense)]"
                  }`}
                >
                  {t.type === "income" ? "+" : "−"}
                  {formatCurrency(t.amount)}
                </span>
              </div>
            </motion.li>
          ))}
        </ul>
      )}
    </section>
  );
}
