import { Lightbulb, PiggyBank, Receipt, Target } from "lucide-react";
import { useMemo } from "react";
import { useFinance } from "../../hooks/useFinance";
import { formatCurrency } from "../../utils/formatCurrency";
import { expensesByCategory } from "../../utils/transactionHelpers";

function currentMonthKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export function InsightsSection() {
  const { transactions, balance } = useFinance();

  const insights = useMemo(() => {
    const ym = currentMonthKey();
    const thisMonth = transactions.filter((t) => t.date.startsWith(ym));
    const incomeM = thisMonth.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const expenseM = thisMonth.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    const netM = incomeM - expenseM;

    const expenseCats = expensesByCategory(thisMonth.filter((t) => t.type === "expense"));
    const topCat = expenseCats[0];

    const expensesAll = transactions.filter((t) => t.type === "expense");
    const largest = expensesAll.reduce<{ title: string; amount: number; date: string } | null>(
      (best, t) => (!best || t.amount > best.amount ? { title: t.title, amount: t.amount, date: t.date } : best),
      null,
    );

    const savingsRate = incomeM > 0 ? Math.round((netM / incomeM) * 1000) / 10 : null;

    return {
      netM,
      incomeM,
      expenseM,
      topCat,
      largest,
      savingsRate,
      txCount: thisMonth.length,
    };
  }, [transactions]);

  const cards = [
    {
      icon: PiggyBank,
      title: "This month’s cash flow",
      body:
        insights.incomeM === 0 && insights.expenseM === 0
          ? "No activity recorded this month yet."
          : `Net ${formatCurrency(insights.netM)} (${insights.txCount} transactions)`,
      sub:
        insights.incomeM > 0 || insights.expenseM > 0
          ? `In ${formatCurrency(insights.incomeM)} · Out ${formatCurrency(insights.expenseM)}`
          : undefined,
    },
    {
      icon: Target,
      title: "Top spend category (this month)",
      body: insights.topCat
        ? `${insights.topCat.name} — ${formatCurrency(insights.topCat.value)}`
        : "No expenses this month.",
      sub: insights.topCat && insights.expenseM > 0
        ? `${Math.round((insights.topCat.value / insights.expenseM) * 100)}% of monthly spend`
        : undefined,
    },
    {
      icon: Receipt,
      title: "Largest expense (all time)",
      body: insights.largest
        ? `${insights.largest.title} — ${formatCurrency(insights.largest.amount)}`
        : "No expenses recorded.",
      sub: insights.largest ? `On ${insights.largest.date}` : undefined,
    },
    {
      icon: Lightbulb,
      title: "Savings rate (this month)",
      body:
        insights.savingsRate === null
          ? "Add income this month to compute a rate."
          : `${insights.savingsRate >= 0 ? "" : "−"}${Math.abs(insights.savingsRate)}% of income retained`,
      sub:
        insights.savingsRate !== null
          ? `Overall balance: ${formatCurrency(balance)}`
          : undefined,
    },
  ];

  return (
    <section className="rounded-2xl border border-border bg-surface-elevated p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-foreground">Insights</h2>
        <p className="text-sm text-muted">Automated highlights from your data</p>
      </div>
      <ul className="space-y-4">
        {cards.map((c) => (
          <li key={c.title} className="flex gap-3 rounded-xl border border-border/80 bg-surface/50 p-3 dark:bg-black/10">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400">
              <c.icon className="h-5 w-5" strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wide text-muted">{c.title}</p>
              <p className="mt-0.5 text-sm font-medium text-foreground">{c.body}</p>
              {c.sub ? <p className="mt-1 text-xs text-muted">{c.sub}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
