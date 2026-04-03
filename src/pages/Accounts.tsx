import { motion } from "framer-motion";
import { Building2, CreditCard, Landmark, Wallet } from "lucide-react";
import { useMemo } from "react";
import { useFinance } from "../hooks/useFinance";
import { formatCurrency } from "../utils/formatCurrency";

type AccountDef = {
  id: string;
  name: string;
  institution: string;
  icon: typeof Landmark;
  share: number;
};

const ACCOUNT_LAYOUT: AccountDef[] = [
  {
    id: "savings",
    name: "Savings",
    institution: "HDFC Bank · Savings",
    icon: Landmark,
    share: 0.48,
  },
  {
    id: "current",
    name: "Primary current",
    institution: "ICICI Bank · Current",
    icon: Building2,
    share: 0.35,
  },
  {
    id: "card",
    name: "Credit card",
    institution: "Axis Bank · Magnus",
    icon: CreditCard,
    share: 0.12,
  },
  {
    id: "cash",
    name: "Cash & wallet",
    institution: "Physical / UPI wallet",
    icon: Wallet,
    share: 0.05,
  },
];

export function Accounts() {
  const { balance, totalIncome, totalExpense } = useFinance();

  const accounts = useMemo(() => {
    const b = Math.max(0, balance);
    return ACCOUNT_LAYOUT.map((a) => ({
      ...a,
      balance: Math.round(b * a.share * 100) / 100,
    }));
  }, [balance]);

  const sumAllocated = accounts.reduce((s, a) => s + a.balance, 0);

  return (
    <div className="mx-auto max-w-[1400px] space-y-8">
      <p className="max-w-2xl text-sm text-muted md:text-base">
        A simple view of how your net balance is spread across accounts. Split updates when your overall balance
        changes.
      </p>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-border bg-gradient-to-br from-brand-500/10 to-transparent p-6 shadow-sm"
      >
        <p className="text-sm font-medium text-muted">Total net across accounts</p>
        <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          {formatCurrency(balance)}
        </p>
        <p className="mt-2 text-sm text-muted">
          Lifetime income {formatCurrency(totalIncome)} · Lifetime expenses {formatCurrency(totalExpense)}
        </p>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-2">
        {accounts.map((a, i) => (
          <motion.article
            key={a.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex gap-4 rounded-2xl border border-border bg-surface-elevated p-5 shadow-sm transition hover:border-brand-300/40 dark:hover:border-brand-500/40"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
              <a.icon className="h-6 w-6" strokeWidth={2} />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-foreground">{a.name}</h3>
              <p className="text-sm text-muted">{a.institution}</p>
              <p className="mt-3 font-mono text-xl font-semibold tabular-nums text-foreground">
                {formatCurrency(a.balance)}
              </p>
              <p className="mt-1 text-xs text-muted">
                {sumAllocated > 0 ? Math.round((a.balance / sumAllocated) * 1000) / 10 : 0}% of allocated total
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      <p className="text-center text-xs text-muted">
        Demo allocation only — connect a real bank API in a future version to sync live balances.
      </p>
    </div>
  );
}
