import { useAuthState } from "@/contextproviders/AuthContextProvider";
import type { SignInDataType, SignUpDataType } from "@/typesnschemas/schemas/AuthSchemas";
import type { AuthResponse } from "@/typesnschemas/types/DataTypes";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { api } from "../mainapisetup";

export const AUTH_QUERY_KEY = ["currentUser"] as const;

export const useAuthQuery = () =>
  useQuery({
    queryKey: AUTH_QUERY_KEY,
    queryFn: getNewAccessFromRefresh,
    retry: false,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });

export const getNewAccessFromRefresh = async () => {
  const response = await api.post("/accounts/refresh/");
  return response.data;
};

export const signUpUser = async (data: SignUpDataType) => {
  try {
    const response = await api.post("/accounts/register/", data);
    return { success: true, message: response.data?.message };
  } catch (error: any) {
    const errorMessage = error.response?.data?.email?.[0];
    return { success: false, message: errorMessage };
  }
};

export const verifyUserEmail = async (token: string) => {
  try {
    const response = await api.post("/accounts/verify-email/", { token });
    return { success: true, message: response.data?.message };
  } catch (error: any) {
    const errorMessage = error.response?.data?.detail?.[0];
    return { success: false, message: errorMessage };
  }
};

export const signInUserApiCall = async (credentials: SignInDataType): Promise<AuthResponse> => {
  try {
    const { data } = await api.post<AuthResponse>("/accounts/login/", credentials);
    return data;
  } catch (error) {
    if (axios.isAxiosError(error) && typeof error.response?.data === "string") {
      throw new Error("Sign in failed. Please try again.");
    }

    throw new Error(`${credentials.accounttype === "learner" ? "Learner account not found. Sign In Unsuccessful" : "Tutor account not found. Sign In Unsuccessful"} `);
  }
};

export const useSignInUser = () => {
  const { setAuthData } = useAuthState();

  return useMutation({
    mutationFn: signInUserApiCall,
    onSuccess: (response) => {
      setAuthData({
        user: response.user,
        access: response.access,
      });
    },
  });
};
