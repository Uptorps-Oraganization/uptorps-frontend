import { setAccessToken } from "@/api/mainapisetup";
import { CURRENT_USER_QUERY_KEY, useAuthRefreshQuery } from "@/api/requests/authqueries";
import type { AuthContextProviderType, AuthResponse } from "@/typesnschemas/types/DataTypes";
import { createContext, useContext, useEffect, type ReactNode } from "react";
import { queryClient } from "./QueryProvider";

const AuthContext = createContext<AuthContextProviderType | null>(null);

export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const { data, isLoading, isSuccess } = useAuthRefreshQuery();

  const setAuthData = async (authData: AuthResponse | null) => {
    await queryClient.setQueryData(CURRENT_USER_QUERY_KEY, authData);
  };

  const getAuthData = queryClient.getQueryData(CURRENT_USER_QUERY_KEY) as AuthResponse | null;

  useEffect(() => {
    if (isSuccess && data) {
      setAuthData({ user: data.user, accessToken: data.access });
      setAccessToken(data.access);
    }
  }, [isSuccess]);

  const authStateValue: AuthContextProviderType = {
    isLoading,
    setAuthData,
    getAuthData,
  };

  return <AuthContext.Provider value={authStateValue}>{children}</AuthContext.Provider>;
};

export const useAuthState = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuthState must be used within an AuthContextProvider");
  return context;
};
