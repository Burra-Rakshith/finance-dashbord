import type { Transaction } from "../types";

export const CATEGORIES = {
  income: ["Salary", "Freelance", "Investments", "Refunds", "Other"],
  expense: ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Health", "Subscriptions", "Other"],
} as const;

function iso(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().slice(0, 10);
}

export const initialTransactions: Transaction[] = [
  { id: "1", title: "Monthly salary", amount: 5200, category: "Salary", date: iso(2), type: "income" },
  { id: "2", title: "Client project — Acme", amount: 1850, category: "Freelance", date: iso(5), type: "income" },
  { id: "3", title: "Dividend payout", amount: 320, category: "Investments", date: iso(12), type: "income" },
  { id: "4", title: "Grocery run", amount: 142.5, category: "Food", date: iso(0), type: "expense" },
  { id: "5", title: "Electric & gas", amount: 189, category: "Bills", date: iso(1), type: "expense" },
  { id: "6", title: "Train pass", amount: 89, category: "Transport", date: iso(3), type: "expense" },
  { id: "7", title: "Coffee & lunch", amount: 48.2, category: "Food", date: iso(0), type: "expense" },
  { id: "8", title: "Online shopping", amount: 267.99, category: "Shopping", date: iso(4), type: "expense" },
  { id: "9", title: "Streaming & apps", amount: 45, category: "Subscriptions", date: iso(6), type: "expense" },
  { id: "10", title: "Pharmacy", amount: 34.5, category: "Health", date: iso(7), type: "expense" },
  { id: "11", title: "Concert tickets", amount: 120, category: "Entertainment", date: iso(8), type: "expense" },
  { id: "12", title: "Tax refund", amount: 410, category: "Refunds", date: iso(14), type: "income" },
];
