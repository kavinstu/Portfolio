import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { verifyToken, login as loginRequest } from "../api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("kp_token"));
  const [username, setUsername] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let cancelled = false;
    if (!token) {
      setChecking(false);
      return;
    }
    verifyToken()
      .then((res) => {
        if (!cancelled) setUsername(res.username);
      })
      .catch(() => {
        if (!cancelled) {
          localStorage.removeItem("kp_token");
          setToken(null);
        }
      })
      .finally(() => {
        if (!cancelled) setChecking(false);
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const login = useCallback(async (u, p) => {
    const res = await loginRequest(u, p);
    localStorage.setItem("kp_token", res.token);
    setToken(res.token);
    setUsername(u);
    return res;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("kp_token");
    setToken(null);
    setUsername(null);
  }, []);

  return (
    <AuthContext.Provider value={{ token, username, checking, isAuthed: !!token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
