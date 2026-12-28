import type { SignInDataType, SignUpDataType } from "@/typesnschemas/schemas/AuthSchemas";
import type { AuthResponse } from "@/typesnschemas/types/DataTypes";
import { useMutation, useQuery } from "@tanstack/react-query";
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
  return useMutation({
    mutationFn: async (credentials: SignInDataType): Promise<AuthResponse> => {
      const { data } = await api.post("/accounts/login/", credentials);
      return { user: data.user, accessToken: data.access };
    },
  });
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

export const useResendEmailVerificationLink = () => {
  return useMutation({
    mutationFn: async (email: string) => {
      const { data } = await api.post("/accounts/resend-verification/", { email });
      return data;
    },
  });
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

export const usePasswordResetRequest = () => {
  return useMutation({
    mutationFn: async (email: string) => {
      const { data } = await api.post("/accounts/password-reset/", { email });
      return data;
    },
  });
};

export const usePasswordConfirmReset = () => {
  return useMutation({
    mutationFn: async (requestData: { token: string; new_password: string }) => {
      const { data } = await api.post("/accounts/password-reset/confirm/", { token: requestData.token, new_password: requestData.new_password });
      return data;
    },
  });
};

export const useLogOutUser = () => {
  return useMutation({
    mutationFn: async () => {
      const { data } = await api.post("/accounts/logout/");
      return data;
    },
  });
};
