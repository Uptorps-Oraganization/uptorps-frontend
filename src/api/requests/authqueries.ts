import { useAuthState } from "@/contextproviders/AuthContextProvider";
import type { SignInDataType, SignUpDataType } from "@/typesnschemas/schemas/AuthSchemas";
import type { AuthResponse } from "@/typesnschemas/types/DataTypes";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { api } from "../mainapisetup";

export const CURRENT_USER_QUERY_KEY = ["currentuser"] as const;

export const useAuthRefreshQuery = () =>
  useQuery({
    queryKey: CURRENT_USER_QUERY_KEY,
    queryFn: async () => {
      const { data } = await api.post("/accounts/refresh/");
      return data;
    },
    retry: false,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });

export const useSignInUser = () => {
  const { setAuthData } = useAuthState();

  return useMutation({
    mutationFn: signInUser,
    onSuccess: (response) => {
      setAuthData({
        user: response.user,
        accessToken: response.accessToken,
      });
    },
  });
};

export const signInUser = async (credentials: SignInDataType): Promise<AuthResponse> => {
  try {
    const { data } = await api.post("/accounts/login/", credentials);
    return { user: data.user, accessToken: data.access };
  } catch (error) {
    if (axios.isAxiosError(error) && typeof error.response?.data === "string") {
      throw new Error("Sign in failed. Please try again.");
    }

    throw new Error(`Account not found. Sign In Unsuccessful`);
  }
};

export const signUpUser = async (data: SignUpDataType) => {
  try {
    const response = await api.post("/accounts/register/", data);
    return { success: true, message: response.data?.message };
  } catch (error: any) {
    const errorMessage = error.response?.data;
    return { success: false, message: errorMessage };
  }
};

export const verifyUserEmail = async (token: string) => {
  try {
    const response = await api.post("/accounts/verify-email/", { token });
    return { success: true, message: response.data };
  } catch (error: any) {
    const errorMessage = error.response?.data?.detail;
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

export const passwordResetRequest = async (email: string) => {
  try {
    await api.post("/accounts/password-reset/", { email });
    return { success: true };
  } catch (error: any) {
    const errorMessage = error.response?.data?.detail;
    return { success: false, message: errorMessage };
  }
};

export const useLogOutUser = () => {
  const { setAuthData } = useAuthState();

  return useMutation({
    mutationFn: logOutUser,
    onSuccess: () => {
      setAuthData(null);
    },
  });
};

export const logOutUser = async () => {
  try {
    await api.post("/accounts/logout/");
    return { success: true };
  } catch (error: any) {
    const errorMessage = error.response?.data?.detail;
    return { success: false, message: errorMessage };
  }
};
