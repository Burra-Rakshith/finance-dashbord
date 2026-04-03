import { Eye, Plus } from "lucide-react";
import { useState } from "react";
import { AddTransactionModal } from "../components/dashboard/AddTransactionModal";
import { BalanceTrendChart } from "../components/dashboard/BalanceTrendChart";
import { ChartsSection } from "../components/dashboard/ChartsSection";
import { InsightsSection } from "../components/dashboard/InsightsSection";
import { RecentActivity } from "../components/dashboard/RecentActivity";
import { SummaryCards } from "../components/dashboard/SummaryCards";
import { TransactionTable } from "../components/dashboard/TransactionTable";
import { useFinance } from "../hooks/useFinance";
import { useRole } from "../hooks/useRole";

export function Dashboard() {
  const { addTransaction } = useFinance();
  const { isAdmin } = useRole();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="mx-auto max-w-[1400px] space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm text-muted md:text-base">
            A clear snapshot of your money: balances, categories, and recent movement in one place.
          </p>
          {isAdmin ? (
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-500/25 transition hover:bg-brand-500"
            >
              <Plus className="h-4 w-4" strokeWidth={2.5} />
              Add transaction
            </button>
          ) : (
            <div className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-sm text-muted">
              <Eye className="h-4 w-4 shrink-0" />
              View-only — switch to Admin in the header to add data
            </div>
          )}
        </div>

        <SummaryCards />

        <BalanceTrendChart />

        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(280px,320px)]">
          <div className="min-w-0 space-y-8">
            <ChartsSection />
            <TransactionTable />
          </div>
          <div className="min-w-0 space-y-8">
            <InsightsSection />
            <RecentActivity />
          </div>
        </div>
      </div>

      <AddTransactionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={addTransaction}
      />
    </>
  );
}
