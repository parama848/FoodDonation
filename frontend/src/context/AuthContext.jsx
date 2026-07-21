import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { authService } from "../services/authService";
import { connectSocket, disconnectSocket } from "../services/socketService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem("fb_token");
    const savedUser = localStorage.getItem("fb_user");
    if (savedToken) setToken(savedToken);
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        /* ignore */
      }
    }
    if (savedToken) {
      authService
        .profile()
        .then((data) => {
          const u = data?.user || data;
          if (u) {
            setUser(u);
            localStorage.setItem("fb_user", JSON.stringify(u));
            connectSocket({ userId: u._id || u.id, role: u.role });
          }
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const persist = useCallback((t, u) => {
    localStorage.setItem("fb_token", t);
    localStorage.setItem("fb_user", JSON.stringify(u));
    setToken(t);
    setUser(u);
    if (u) connectSocket({ userId: u._id || u.id, role: u.role });
  }, []);

  const login = useCallback(
    async (payload) => {
      const data = await authService.login(payload);
      const t = data.token || data.accessToken;
      const u = data.user || data;
      persist(t, u);
      return u;
    },
    [persist],
  );

  const register = useCallback(
    async (payload) => {
      const data = await authService.register(payload);
      const t = data.token || data.accessToken;
      const u = data.user || data;
      if (t) persist(t, u);
      return u;
    },
    [persist],
  );

  const logout = useCallback(() => {
    localStorage.removeItem("fb_token");
    localStorage.removeItem("fb_user");
    disconnectSocket();
    setToken(null);
    setUser(null);
  }, []);

  const updateUser = useCallback((u) => {
    setUser(u);
    localStorage.setItem("fb_user", JSON.stringify(u));
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, register, logout, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};