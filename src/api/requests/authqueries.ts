import { useAuthState } from "@/contextproviders/AuthContextProvider";
import type { SignInDataType, SignUpDataType } from "@/typesnschemas/schemas/AuthSchemas";
import type { AuthResponse } from "@/typesnschemas/types/DataTypes";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { api } from "../mainapisetup";

export const AUTH_QUERY_KEY = ["currentUser"] as const;

export const useAuthRefreshQuery = () =>
  useQuery({
    queryKey: AUTH_QUERY_KEY,
    queryFn: async () => {
      const { data } = await api.post("/accounts/refresh/");
      return data;
    },
    retry: false,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });

export const signUpUser = async (data: SignUpDataType) => {
  try {
    const response = await api.post("/accounts/register/", data);
    return { success: true, message: response.data?.message };
  } catch (error: any) {
    const errorMessage = error.response?.data;
    return { success: false, message: errorMessage };
  }
};

export const resendEmailVerificationLink = async (email: string) => {
  try {
    const response = await api.post("/accounts/resend-verification/", { email });
    return { success: true, message: response.data?.message };
  } catch (error: any) {
    const errorMessage = error.response?.data?.detail;
    return { success: false, message: errorMessage };
  }
};

export const verifyUserEmail = async (token: string) => {
  try {
    const response = await api.post("/accounts/verify-email/", { token });
    return { success: true, message: response.data?.message };
  } catch (error: any) {
    const errorMessage = error.response?.data?.detail;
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

    throw new Error(`${credentials.accounttype === "learner" ? "Learner" : "Tutor"} account not found. Sign In Unsuccessful`);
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

export const passwordResetRequest = async (email: string) => {
  try {
    await api.post("/accounts/password-reset/", { email });
    return { success: true };
  } catch (error: any) {
    const errorMessage = error.response?.data?.detail;
    return { success: false, message: errorMessage };
  }
};
