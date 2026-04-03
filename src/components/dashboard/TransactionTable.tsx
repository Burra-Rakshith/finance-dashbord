import { ArrowDown, ArrowUp, ArrowUpDown, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { filterTransactions, sortTransactions } from "../../context/FinanceContext";
import { useFinance } from "../../hooks/useFinance";
import type { SortDir, SortKey, Transaction, TransactionType } from "../../types";
import { formatCurrency, formatShortDate } from "../../utils/formatCurrency";
import { CategoryBadge } from "../ui/CategoryBadge";

function SortButton({
  label,
  active,
  dir,
  onClick,
}: {
  label: string;
  active: boolean;
  dir: SortDir;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1 font-medium transition hover:text-foreground ${
        active ? "text-brand-600 dark:text-brand-400" : "text-muted"
      }`}
    >
      {label}
      {active ? (
        dir === "asc" ? (
          <ArrowUp className="h-3.5 w-3.5" />
        ) : (
          <ArrowDown className="h-3.5 w-3.5" />
        )
      ) : (
        <ArrowUpDown className="h-3.5 w-3.5 opacity-50" />
      )}
    </button>
  );
}

export function TransactionTable() {
  const { transactions } = useFinance();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | TransactionType>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const categories = useMemo(() => {
    const s = new Set<string>();
    transactions.forEach((t) => s.add(t.category));
    return Array.from(s).sort();
  }, [transactions]);

  const rows = useMemo(() => {
    const filtered = filterTransactions(transactions, {
      search,
      typeFilter,
      categoryFilter,
    });
    return sortTransactions(filtered, sortKey, sortDir);
  }, [transactions, search, typeFilter, categoryFilter, sortKey, sortDir]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "date" ? "desc" : "desc");
    }
  }

  return (
    <section className="min-w-0 w-full rounded-2xl border border-border bg-surface-elevated shadow-sm">
      <div className="flex flex-col gap-4 border-b border-border p-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-base font-semibold text-foreground">Transactions</h2>
          <p className="text-sm text-muted">Sort, filter, and search your activity</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title..."
              className="w-full rounded-xl border border-border bg-surface py-2 pl-9 pr-3 text-sm text-foreground outline-none ring-brand-500/30 placeholder:text-muted focus:border-brand-400 focus:ring-2"
            />
          </div>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as typeof typeFilter)}
            className="rounded-xl border border-border bg-surface px-3 py-2 text-sm text-foreground outline-none ring-brand-500/30 focus:border-brand-400 focus:ring-2"
            aria-label="Filter by type"
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-xl border border-border bg-surface px-3 py-2 text-sm text-foreground outline-none ring-brand-500/30 focus:border-brand-400 focus:ring-2"
            aria-label="Filter by category"
          >
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="min-w-0 overflow-x-auto">
        <table className="w-full min-w-0 table-fixed border-collapse text-left text-sm md:text-[15px]">
          <colgroup>
            <col className="w-[32%]" />
            <col className="w-[22%]" />
            <col className="w-[18%]" />
            <col className="w-[16%]" />
            <col className="w-[12%]" />
          </colgroup>
          <thead>
            <tr className="border-b border-border bg-black/[0.02] dark:bg-white/[0.03]">
              <th className="px-4 py-3 font-medium text-muted sm:px-5">Title</th>
              <th className="px-4 py-3 text-right font-medium text-muted sm:px-5">
                <div className="flex justify-end">
                  <SortButton
                    label="Amount"
                    active={sortKey === "amount"}
                    dir={sortDir}
                    onClick={() => toggleSort("amount")}
                  />
                </div>
              </th>
              <th className="px-4 py-3 font-medium text-muted sm:px-5">Category</th>
              <th className="px-4 py-3 font-medium text-muted sm:px-5">
                <SortButton
                  label="Date"
                  active={sortKey === "date"}
                  dir={sortDir}
                  onClick={() => toggleSort("date")}
                />
              </th>
              <th className="px-4 py-3 font-medium text-muted sm:px-5">Type</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-16 text-center sm:px-5">
                  <div className="mx-auto max-w-sm">
                    <p className="text-base font-medium text-foreground">
                      {transactions.length === 0 ? "No transactions yet" : "No transactions match"}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      {transactions.length === 0
                        ? "Add your first transaction using the button above."
                        : "Try adjusting filters or add a new transaction to see it here."}
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              rows.map((t: Transaction) => (
                <tr
                  key={t.id}
                  className="border-b border-border/80 transition hover:bg-black/[0.02] dark:hover:bg-white/[0.04]"
                >
                  <td className="max-w-0 px-4 py-3.5 font-medium text-foreground sm:px-5" title={t.title}>
                    <span className="block truncate">{t.title}</span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right sm:px-5">
                    <span
                      className={`inline-block font-mono text-sm font-semibold tabular-nums md:text-[15px] ${
                        t.type === "income" ? "text-[var(--color-income)]" : "text-[var(--color-expense)]"
                      }`}
                    >
                      {t.type === "income" ? "+" : "−"}
                      {formatCurrency(t.amount)}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 sm:px-5">
                    <CategoryBadge category={t.category} type={t.type} />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-muted sm:px-5">{formatShortDate(t.date)}</td>
                  <td className="px-4 py-3.5 sm:px-5">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold sm:px-2.5 sm:text-xs ${
                        t.type === "income"
                          ? "bg-[color-mix(in_oklch,var(--color-income)_14%,transparent)] text-[var(--color-income)]"
                          : "bg-[color-mix(in_oklch,var(--color-expense)_14%,transparent)] text-[var(--color-expense)]"
                      }`}
                    >
                      {t.type === "income" ? "Income" : "Expense"}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
