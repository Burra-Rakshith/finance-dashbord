import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { TopNav } from "./TopNav";

const PAGE_META: Record<string, { title: string; subtitle?: string }> = {
  "/": { title: "Dashboard", subtitle: "Track income, spending, and insights" },
  "/analytics": { title: "Analytics", subtitle: "Trends and spending insights" },
  "/accounts": { title: "Accounts", subtitle: "Balances across your wallets" },
};

function pageMeta(pathname: string) {
  const key = pathname.replace(/\/$/, "") || "/";
  return PAGE_META[key] ?? PAGE_META["/"];
}

export function DashboardLayout() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { pathname } = useLocation();
  const { title, subtitle } = pageMeta(pathname);

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar mobileOpen={mobileNavOpen} onCloseMobile={() => setMobileNavOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopNav
          onMenuClick={() => setMobileNavOpen(true)}
          title={title}
          subtitle={subtitle}
        />
        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
