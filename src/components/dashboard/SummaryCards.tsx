import { motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";
import { useFinance } from "../../hooks/useFinance";
import { formatCurrency } from "../../utils/formatCurrency";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export function SummaryCards() {
  const { balance, totalIncome, totalExpense } = useFinance();

  const cards = [
    {
      label: "Total balance",
      value: formatCurrency(balance),
      icon: Wallet,
      accent: "from-brand-500/15 to-brand-600/5 text-brand-600 dark:text-brand-400",
      iconBg: "bg-brand-500/15 text-brand-600 dark:text-brand-400",
    },
    {
      label: "Total income",
      value: formatCurrency(totalIncome),
      icon: ArrowDownLeft,
      accent: "from-[color-mix(in_oklch,var(--color-income)_18%,transparent)] to-transparent text-[var(--color-income)]",
      iconBg: "bg-[color-mix(in_oklch,var(--color-income)_18%,transparent)] text-[var(--color-income)]",
    },
    {
      label: "Total expenses",
      value: formatCurrency(totalExpense),
      icon: ArrowUpRight,
      accent: "from-[color-mix(in_oklch,var(--color-expense)_18%,transparent)] to-transparent text-[var(--color-expense)]",
      iconBg: "bg-[color-mix(in_oklch,var(--color-expense)_18%,transparent)] text-[var(--color-expense)]",
    },
  ];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      {cards.map((c) => (
        <motion.div
          key={c.label}
          variants={item}
          className="group relative overflow-hidden rounded-2xl border border-border bg-surface-elevated p-5 shadow-sm transition hover:border-brand-300/40 hover:shadow-md dark:hover:border-brand-500/40"
        >
          <div
            className={`pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br ${c.accent} opacity-90 blur-2xl transition group-hover:scale-110`}
          />
          <div className="relative flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-muted">{c.label}</p>
              <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-foreground md:text-[1.65rem]">
                {c.value}
              </p>
            </div>
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${c.iconBg}`}>
              <c.icon className="h-5 w-5" strokeWidth={2} />
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
