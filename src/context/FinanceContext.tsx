import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { initialTransactions } from "../data/mockTransactions";
import type { Transaction, TransactionType } from "../types";
import { generateId, sumByType } from "../utils/transactionHelpers";
import { useRole } from "./RoleContext";

export type NewTransactionInput = Omit<Transaction, "id">;

type FinanceContextValue = {
  transactions: Transaction[];
  addTransaction: (input: NewTransactionInput) => void;
  totalIncome: number;
  totalExpense: number;
  balance: number;
};

const FinanceContext = createContext<FinanceContextValue | null>(null);

export function FinanceProvider({ children }: { children: ReactNode }) {
  const { isAdmin } = useRole();
  const [transactions, setTransactions] = useState<Transaction[]>(() => [...initialTransactions]);

  const addTransaction = useCallback(
    (input: NewTransactionInput) => {
      if (!isAdmin) return;
      setTransactions((prev) => [
        { ...input, id: generateId() },
        ...prev,
      ]);
    },
    [isAdmin],
  );

  const { totalIncome, totalExpense, balance } = useMemo(() => {
    const income = sumByType(transactions, "income");
    const expense = sumByType(transactions, "expense");
    return {
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense,
    };
  }, [transactions]);

  const value = useMemo(
    () => ({
      transactions,
      addTransaction,
      totalIncome,
      totalExpense,
      balance,
    }),
    [transactions, addTransaction, totalIncome, totalExpense, balance],
  );

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error("useFinance must be used within FinanceProvider");
  return ctx;
}

export function filterTransactions(
  list: Transaction[],
  opts: {
    search: string;
    typeFilter: "all" | TransactionType;
    categoryFilter: string;
  },
): Transaction[] {
  const q = opts.search.trim().toLowerCase();
  return list.filter((t) => {
    if (opts.typeFilter !== "all" && t.type !== opts.typeFilter) return false;
    if (opts.categoryFilter !== "all" && t.category !== opts.categoryFilter) return false;
    if (q && !t.title.toLowerCase().includes(q)) return false;
    return true;
  });
}

export function sortTransactions(
  list: Transaction[],
  sortKey: "date" | "amount",
  dir: "asc" | "desc",
): Transaction[] {
  const mult = dir === "asc" ? 1 : -1;
  return [...list].sort((a, b) => {
    if (sortKey === "date") {
      const da = new Date(a.date).getTime();
      const db = new Date(b.date).getTime();
      return (da - db) * mult;
    }
    return (a.amount - b.amount) * mult;
  });
}
