import React, { createContext, useState, useEffect,type ReactNode } from "react";
import { clearAuth, getAuthToken, getAuthUser, setAuthToken, setAuthUser, setRefreshToken } from "../utils/auth";
import type {Tokens, User as userTypes } from "./types";

export interface AuthContextType {
  user: any;
  token: string | null;
  login: (tokens: Tokens, user: userTypes) => void;
  logout: () => void;
  loading: boolean; 
}
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState<string | null>(null);
 const [loading, setLoading] = useState(true);
  useEffect(() => {
    debugger;
    const savedToken = getAuthToken()
    const savedUser = getAuthUser()
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
   setLoading(false);
  }, []);

  const login = (tokens: Tokens, user: userTypes) => {
    debugger;
      if (!tokens || !user) return;
      const {authToken,refreshToken}=tokens
      setAuthToken(authToken)
      setRefreshToken(refreshToken)
      setAuthUser(user)
      setToken(authToken);
      setUser(user);
  };

  const logout = () => {
    clearAuth()
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout,loading }}>
      {children}
    </AuthContext.Provider>
  );
};
