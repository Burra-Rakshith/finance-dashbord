import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type UserRole = "viewer" | "admin";

const STORAGE_KEY = "finance-dashboard-role";

type RoleContextValue = {
  role: UserRole;
  setRole: (role: UserRole) => void;
  isAdmin: boolean;
  isViewer: boolean;
};

const RoleContext = createContext<RoleContextValue | null>(null);

function readStoredRole(): UserRole {
  if (typeof window === "undefined") return "admin";
  const v = localStorage.getItem(STORAGE_KEY);
  return v === "viewer" || v === "admin" ? v : "admin";
}

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<UserRole>(readStoredRole);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, role);
  }, [role]);

  const setRole = useCallback((r: UserRole) => setRoleState(r), []);

  const value = useMemo(
    () => ({
      role,
      setRole,
      isAdmin: role === "admin",
      isViewer: role === "viewer",
    }),
    [role, setRole],
  );

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used within RoleProvider");
  return ctx;
}
