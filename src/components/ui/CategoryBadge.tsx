import type { TransactionType } from "../../types";

const styles: Record<TransactionType, string> = {
  income:
    "bg-[color-mix(in_oklch,var(--color-income)_12%,transparent)] text-[var(--color-income)] border-[color-mix(in_oklch,var(--color-income)_25%,transparent)]",
  expense:
    "bg-[color-mix(in_oklch,var(--color-expense)_12%,transparent)] text-[var(--color-expense)] border-[color-mix(in_oklch,var(--color-expense)_25%,transparent)]",
};

export function CategoryBadge({
  category,
  type,
}: {
  category: string;
  type: TransactionType;
}) {
  return (
    <span
      className={`inline-flex max-w-[140px] items-center truncate rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[type]}`}
      title={category}
    >
      {category}
    </span>
  );
}
