import { createContext, useContext, useEffect, useRef, useState } from "react";
import client, { setAuthFailureHandler } from "../api/client";

const AuthContext = createContext(null);

const USER_KEY = "segrego_user";
const TOKEN_KEY = "segrego_token";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const logoutTimerRef = useRef(null);

  const clearLogoutTimer = () => {
    if (logoutTimerRef.current) {
      clearTimeout(logoutTimerRef.current);
      logoutTimerRef.current = null;
    }
  };

  const logout = () => {
    clearLogoutTimer();
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  };

  const getTokenExpiration = (token) => {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.exp ? payload.exp * 1000 : null;
    } catch {
      return null;
    }
  };

  const scheduleAutoLogout = (token) => {
    clearLogoutTimer();
    const expirationTime = getTokenExpiration(token);
    if (!expirationTime) {
      return;
    }
    const timeout = expirationTime - Date.now();
    if (timeout <= 0) {
      logout();
      return;
    }
    logoutTimerRef.current = window.setTimeout(() => {
      logout();
    }, timeout);
  };

  useEffect(() => {
    const storedUser = localStorage.getItem(USER_KEY);
    const storedToken = localStorage.getItem(TOKEN_KEY);
    if (storedUser && storedToken) {
      const expirationTime = getTokenExpiration(storedToken);
      if (expirationTime && expirationTime > Date.now()) {
        setUser(JSON.parse(storedUser));
        scheduleAutoLogout(storedToken);
      } else {
        logout();
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    setAuthFailureHandler(() => logout());
    return () => {
      setAuthFailureHandler(null);
      clearLogoutTimer();
    };
  }, []);

  const persistSession = (payload) => {
    const sessionUser = {
      id: payload.id,
      name: payload.name,
      email: payload.email,
      role: payload.role
    };
    localStorage.setItem(USER_KEY, JSON.stringify(sessionUser));
    localStorage.setItem(TOKEN_KEY, payload.token);
    setUser(sessionUser);
    scheduleAutoLogout(payload.token);
  };

  const login = async (values) => {
    const { data } = await client.post("/auth/login", values);
    persistSession(data);
    return data;
  };

  const register = async (values) => {
    const { data } = await client.post("/auth/register", values);
    persistSession(data);
    return data;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
