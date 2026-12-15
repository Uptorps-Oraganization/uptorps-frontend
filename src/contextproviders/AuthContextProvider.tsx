import { AUTH_QUERY_KEY, useAuthRefreshQuery } from "@/api/requests/authqueries";
import type { AuthContextType, AuthResponse } from "@/typesnschemas/types/DataTypes";
import { createContext, useContext, type ReactNode } from "react";
import { queryClient } from "./QueryProvider";

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const { data, isLoading } = useAuthRefreshQuery();

  const setAuthData = (authData: AuthResponse | null) => {
    queryClient.setQueryData(AUTH_QUERY_KEY, authData);
  };

  const authStateValue: AuthContextType = {
    currentUser: data?.user ?? null,
    accessToken: data?.access ?? null,
    isLoading,
    setAuthData,
  };

  return <AuthContext.Provider value={authStateValue}>{children}</AuthContext.Provider>;
};

export const useAuthState = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuthState must be used within an AuthContextProvider");
  return context;
};
