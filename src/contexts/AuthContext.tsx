import { createContext, useState, useEffect, type ReactNode } from "react";
import { login as loginService } from "@/services/auth/login";
import api from "@/services/api";
import type { User } from "@/@types/user";
import { logoutService } from "@/services/auth/logout";
import { jwtDecode } from "jwt-decode";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  accessToken: string | null;
  refreshToken: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Ao montar, pega do localStorage (se existir) e inicializa o contexto
    const storedAccess = localStorage.getItem("accessToken");
    const storedRefresh = localStorage.getItem("refreshToken");
    const storedUser = localStorage.getItem("user");

    if (storedAccess) setAccessToken(storedAccess);
    if (storedRefresh) setRefreshToken(storedRefresh);
    if (storedUser) setUser(JSON.parse(storedUser));

    if (storedAccess) {
      api.defaults.headers.Authorization = `Bearer ${storedAccess}`;
    }

    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const { user: loggedUser, accessToken: at, refreshToken: rt } = await loginService({
      data: { email, password },
    });

    localStorage.setItem("accessToken", at);
    localStorage.setItem("refreshToken", rt);
    localStorage.setItem("user", JSON.stringify(loggedUser));

    setUser(loggedUser);
    setAccessToken(at);
    setRefreshToken(rt);

    api.defaults.headers.Authorization = `Bearer ${at}`;
  };

  const logout = async () => {
    try {
      if (accessToken && refreshToken) {
        const decoded: any = jwtDecode(accessToken);
        const userId = decoded.sub || decoded.id;

        await logoutService({ userId, refreshToken });
      }
    } catch (error) {
      console.error("Erro ao deslogar:", error);
    } finally {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
      setUser(null);
      setAccessToken(null);
      setRefreshToken(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, accessToken, refreshToken, login, logout }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
}
