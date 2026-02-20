import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export type UserRole = "user" | "admin";

interface AuthUser {
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: AuthUser | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
  getDashboardPath: () => string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);

  const login = useCallback((email: string, password: string) => {
    // Temporary admin check
    const isAdmin = email === "admin@example.com" && password === "admin123";
    const role: UserRole = isAdmin ? "admin" : "user";
    const name = email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    setUser({ name, email, role });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const getDashboardPath = useCallback(() => {
    if (!user) return "/login";
    return user.role === "admin" ? "/admin/dashboard" : "/dashboard";
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, logout, getDashboardPath }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
