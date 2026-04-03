# Finance Dashboard UI

A modern, responsive finance dashboard for tracking income, expenses, transactions, and spending insights. The UI follows a professional fintech / SaaS style (clean typography, subtle depth, clear hierarchy).

## Features

- **Layout**: Responsive shell with collapsible sidebar (hamburger on mobile), top bar, and main content.
- **Summary cards**: Total balance, total income, and total expenses with icons and light motion.
- **Transactions**: Sortable table (date, amount), filters (type, category), search, color-coded amounts and type badges.
- **Charts**: Pie chart (income vs expense) and bar chart (category expenses) via Recharts with tooltips.
- **Add transaction**: Validated modal form; new rows appear immediately in state.
- **State**: `FinanceProvider` (Context) holds transactions and derived totals; theme is separate `ThemeProvider`.
- **Dark mode**: Toggle in the header; preference stored in `localStorage`.
- **UX**: Empty states, hover states, category badges, recent activity list, Framer Motion on key surfaces.

## Tech stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) for dev and build
- [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`)
- [Recharts](https://recharts.org/) for charts
- [Lucide React](https://lucide.dev/) for icons
- [Framer Motion](https://www.framer.com/motion/) for subtle animations

## Installation

```bash
npm install
```

## Scripts

| Command       | Description                |
| ------------- | -------------------------- |
| `npm run dev` | Start dev server (Vite)    |
| `npm run build` | Typecheck + production build |
| `npm run preview` | Preview production build locally |

## Folder structure

```
src/
  components/
    dashboard/     # SummaryCards, charts, table, modal, recent activity
    layout/        # DashboardLayout, Sidebar, TopNav
    ui/            # Shared UI (e.g. CategoryBadge)
  context/         # FinanceContext, ThemeContext
  data/            # Mock transactions and category lists
  hooks/           # Re-exports for useFinance / useTheme
  pages/           # Dashboard page
  types/           # Shared TypeScript types
  utils/           # Formatting and transaction helpers
  App.tsx
  main.tsx
  index.css
```

## Configuration

- **Vite**: `vite.config.ts` — React plugin + Tailwind Vite plugin.
- **TypeScript**: `tsconfig.json` — strict mode, JSX preserved for Vite.

## Future improvements

- Persist transactions to a backend or local IndexedDB.
- User authentication and multi-account support.
- CSV import/export and recurring transactions.
- Budgets per category with alerts.
- Unit and E2E tests (Vitest, Playwright).
- Code-splitting Recharts to reduce initial bundle size.

## License

Private / use as you like for your projects.
