import { createContext, useContext, useEffect, useState } from "react";
import client from "../api/client";

const AuthContext = createContext(null);

const USER_KEY = "segrego_user";
const TOKEN_KEY = "segrego_token";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem(USER_KEY);
    const storedToken = localStorage.getItem(TOKEN_KEY);
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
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

  const logout = () => {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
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
