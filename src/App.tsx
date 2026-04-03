import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import { FinanceProvider } from "./context/FinanceContext";
import { RoleProvider } from "./context/RoleContext";
import { ThemeProvider } from "./context/ThemeContext";
import { Accounts } from "./pages/Accounts";
import { Analytics } from "./pages/Analytics";
import { Dashboard } from "./pages/Dashboard";

export default function App() {
  return (
    <ThemeProvider>
      <RoleProvider>
        <FinanceProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<DashboardLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="analytics" element={<Analytics />} />
                <Route path="accounts" element={<Accounts />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </FinanceProvider>
      </RoleProvider>
    </ThemeProvider>
  );
}
