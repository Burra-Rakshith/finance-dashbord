import { Menu, Moon, Shield, Sun } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import { useRole } from "../../hooks/useRole";
import type { UserRole } from "../../context/RoleContext";

type TopNavProps = {
  onMenuClick: () => void;
  title: string;
  subtitle?: string;
};

export function TopNav({ onMenuClick, title, subtitle }: TopNavProps) {
  const { theme, toggleTheme } = useTheme();
  const { role, setRole, isViewer } = useRole();

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-2 border-b border-border bg-surface/80 px-3 backdrop-blur-md sm:gap-4 sm:px-6">
      <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-elevated text-foreground shadow-sm transition hover:border-brand-300/50 md:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="truncate text-lg font-semibold tracking-tight text-foreground md:text-xl">{title}</h1>
            {isViewer ? (
              <span className="shrink-0 rounded-full border border-border bg-surface-elevated px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
                View-only
              </span>
            ) : null}
          </div>
          {subtitle ? <p className="truncate text-sm text-muted">{subtitle}</p> : null}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <label className="flex items-center gap-1" htmlFor="role-select">
          <Shield className="hidden h-3.5 w-3.5 text-muted sm:block" aria-hidden />
          <span className="sr-only">Role</span>
          <select
            id="role-select"
            value={role}
            onChange={(e) => setRole(e.target.value as UserRole)}
            className="max-w-[100px] cursor-pointer rounded-lg border border-border bg-surface-elevated py-1.5 pl-2 pr-6 text-xs font-medium text-foreground outline-none ring-brand-500/30 focus:border-brand-400 focus:ring-2 sm:max-w-none sm:pr-7 sm:text-sm"
            aria-label="User role: Viewer or Admin"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </label>

        <button
          type="button"
          onClick={toggleTheme}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-elevated text-foreground shadow-sm transition hover:border-brand-300/50"
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
      </div>
    </header>
  );
}
