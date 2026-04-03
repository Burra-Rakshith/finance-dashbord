import { LayoutDashboard, PieChart, Wallet, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

const nav = [
  { label: "Overview", to: "/", icon: LayoutDashboard, end: true as const },
  { label: "Analytics", to: "/analytics", icon: PieChart },
  { label: "Accounts", to: "/accounts", icon: Wallet },
];

type SidebarProps = {
  mobileOpen: boolean;
  onCloseMobile: () => void;
};

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-border bg-surface-elevated shadow-xl transition-transform duration-300 ease-out md:static md:z-0 md:translate-x-0 md:shadow-none ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <div className="flex h-16 items-center justify-between gap-2 border-b border-border px-5 md:justify-start">
          <Link
            to="/"
            onClick={onCloseMobile}
            className="flex min-w-0 items-center gap-2.5 rounded-lg outline-none ring-brand-500/40 focus-visible:ring-2"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-md shadow-brand-500/25">
              <Wallet className="h-[18px] w-[18px]" strokeWidth={2} />
            </div>
            <div className="min-w-0 text-left">
              <p className="text-sm font-semibold tracking-tight text-foreground">Finora</p>
              <p className="text-[11px] text-muted">Finance</p>
            </div>
          </Link>
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-lg p-2 text-muted transition hover:bg-black/5 hover:text-foreground md:hidden dark:hover:bg-white/10"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-brand-500/10 text-brand-600 dark:text-brand-400"
                    : "text-muted hover:bg-black/5 hover:text-foreground dark:hover:bg-white/10"
                }`
              }
            >
              <item.icon className="h-[18px] w-[18px] shrink-0" strokeWidth={2} />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-border p-4">
          <p className="text-[11px] leading-relaxed text-muted">
            Secure overview of your cash flow. Data stays in this browser session.
          </p>
        </div>
      </aside>
      {mobileOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-[2px] md:hidden"
          aria-hidden
          onClick={onCloseMobile}
        />
      ) : null}
    </>
  );
}
