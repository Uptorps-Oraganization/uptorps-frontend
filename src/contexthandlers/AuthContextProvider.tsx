/* eslint-disable react-refresh/only-export-components */

import { AUTH_QUERY_KEY, useAuthQuery } from "@/api/requests/authqueries";
import type { AuthContextType } from "@/typesnschemas/types/DataTypes";
import { createContext, useContext, type ReactNode } from "react";
import { queryClient } from "./QueryProvider";

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const { data, isLoading } = useAuthQuery();

  const setAuthData = (authData: { user: AuthContextType["currentUser"]; access: string } | null) => {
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
