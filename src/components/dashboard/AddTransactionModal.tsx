import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { CATEGORIES } from "../../data/mockTransactions";
import type { NewTransactionInput } from "../../context/FinanceContext";
import type { TransactionType } from "../../types";

type FormState = {
  title: string;
  amount: string;
  category: string;
  date: string;
  type: TransactionType;
};

const emptyForm = (): FormState => ({
  title: "",
  amount: "",
  category: CATEGORIES.expense[0],
  date: new Date().toISOString().slice(0, 10),
  type: "expense",
});

type AddTransactionModalProps = {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: NewTransactionInput) => void;
};

export function AddTransactionModal({ open, onClose, onSubmit }: AddTransactionModalProps) {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const categoryOptions =
    form.type === "income" ? [...CATEGORIES.income] : [...CATEGORIES.expense];

  useEffect(() => {
    if (!open) return;
    setForm(emptyForm());
    setErrors({});
  }, [open]);

  useEffect(() => {
    setForm((f) => {
      const opts = (f.type === "income" ? CATEGORIES.income : CATEGORIES.expense) as readonly string[];
      if (opts.includes(f.category)) return f;
      return { ...f, category: opts[0] ?? "" };
    });
  }, [form.type]);

  function validate(): boolean {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.title.trim()) e.title = "Title is required";
    const num = Number.parseFloat(form.amount);
    if (Number.isNaN(num) || num <= 0) e.amount = "Enter a valid amount";
    if (!form.category) e.category = "Pick a category";
    if (!form.date) e.date = "Date is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    const amount = Number.parseFloat(form.amount);
    onSubmit({
      title: form.title.trim(),
      amount,
      category: form.category,
      date: form.date,
      type: form.type,
    });
    onClose();
  }

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            key="add-tx-backdrop"
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px]"
            aria-hidden
            onClick={onClose}
          />
          <motion.div
            key="add-tx-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-tx-title"
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="fixed left-1/2 top-1/2 z-[60] w-[min(100%-1.5rem,440px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-surface-elevated p-6 shadow-2xl"
          >
            <div className="mb-6 flex items-start justify-between gap-3">
              <div>
                <h2 id="add-tx-title" className="text-lg font-semibold text-foreground">
                  Add transaction
                </h2>
                <p className="text-sm text-muted">Log income or an expense. Updates apply instantly.</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-2 text-muted transition hover:bg-black/5 hover:text-foreground dark:hover:bg-white/10"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="tx-title" className="mb-1.5 block text-sm font-medium text-foreground">
                  Title
                </label>
                <input
                  id="tx-title"
                  value={form.title}
                  onChange={(ev) => setForm((f) => ({ ...f, title: ev.target.value }))}
                  className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-foreground outline-none ring-brand-500/30 transition placeholder:text-muted focus:border-brand-400 focus:ring-2"
                  placeholder="e.g. Grocery run"
                  autoComplete="off"
                />
                {errors.title ? <p className="mt-1 text-xs text-[var(--color-expense)]">{errors.title}</p> : null}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="tx-type" className="mb-1.5 block text-sm font-medium text-foreground">
                    Type
                  </label>
                  <select
                    id="tx-type"
                    value={form.type}
                    onChange={(ev) =>
                      setForm((f) => ({ ...f, type: ev.target.value as TransactionType }))
                    }
                    className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-foreground outline-none ring-brand-500/30 focus:border-brand-400 focus:ring-2"
                  >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="tx-amount" className="mb-1.5 block text-sm font-medium text-foreground">
                    Amount
                  </label>
                  <input
                    id="tx-amount"
                    inputMode="decimal"
                    value={form.amount}
                    onChange={(ev) => setForm((f) => ({ ...f, amount: ev.target.value }))}
                    className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 font-mono text-sm text-foreground outline-none ring-brand-500/30 placeholder:text-muted focus:border-brand-400 focus:ring-2"
                    placeholder="0.00"
                  />
                  {errors.amount ? (
                    <p className="mt-1 text-xs text-[var(--color-expense)]">{errors.amount}</p>
                  ) : null}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="tx-cat" className="mb-1.5 block text-sm font-medium text-foreground">
                    Category
                  </label>
                  <select
                    id="tx-cat"
                    value={form.category}
                    onChange={(ev) => setForm((f) => ({ ...f, category: ev.target.value }))}
                    className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-foreground outline-none ring-brand-500/30 focus:border-brand-400 focus:ring-2"
                  >
                    {categoryOptions.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  {errors.category ? (
                    <p className="mt-1 text-xs text-[var(--color-expense)]">{errors.category}</p>
                  ) : null}
                </div>
                <div>
                  <label htmlFor="tx-date" className="mb-1.5 block text-sm font-medium text-foreground">
                    Date
                  </label>
                  <input
                    id="tx-date"
                    type="date"
                    value={form.date}
                    onChange={(ev) => setForm((f) => ({ ...f, date: ev.target.value }))}
                    className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-foreground outline-none ring-brand-500/30 focus:border-brand-400 focus:ring-2"
                  />
                  {errors.date ? <p className="mt-1 text-xs text-[var(--color-expense)]">{errors.date}</p> : null}
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-black/5 dark:hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-500/25 transition hover:bg-brand-500"
                >
                  Add transaction
                </button>
              </div>
            </form>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
