/* eslint-disable react-refresh/only-export-components */

import { useAuthQuery } from "@/api/requests/authqueries";
import type { AuthContextType } from "@/typesnschemas/types/DataTypes";
import { createContext, useContext, useState, type ReactNode } from "react";

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const { data, isLoading } = useAuthQuery();

  const [user, setUser] = useState<AuthContextType["currentUser"] | null>(null);
  const [token, setAccessToken] = useState<string | null>(null);

  const currentUser = user ?? data?.user ?? null;
  const accessToken = token ?? data?.access ?? null;

  const authStateValue: AuthContextType = {
    currentUser,
    setUser,
    isLoading,
    accessToken,
    setAccessToken,
  };

  return <AuthContext.Provider value={authStateValue}>{children}</AuthContext.Provider>;
};

export const useAuthState = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuthState must be used within an AuthContextProvider");
  return context;
};
