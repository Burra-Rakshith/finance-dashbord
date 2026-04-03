export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  type: TransactionType;
}

export type SortKey = "date" | "amount";
export type SortDir = "asc" | "desc";
