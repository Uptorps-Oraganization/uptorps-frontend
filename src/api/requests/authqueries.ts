import { useAuthState } from "@/contextproviders/AuthContextProvider";
import type { SignInDataType, SignUpDataType } from "@/typesnschemas/schemas/AuthSchemas";
import type { AuthResponse } from "@/typesnschemas/types/DataTypes";
import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "../mainapisetup";

export const CURRENT_USER_QUERY_KEY = ["current_user"] as const;
export const USERS_STATS = ["users_stats"] as const;

export const useAuthRefreshQuery = () =>
  useQuery({
    queryKey: CURRENT_USER_QUERY_KEY,
    queryFn: async () => {
      const { data } = await api.post("/accounts/refresh/");
      return { user: data.user, accessToken: data.access };
    },
    retry: false,
    staleTime: Infinity,
  });

export const useGetUsersStats = () => {
  const { getAuthData } = useAuthState();

  return useQuery({
    queryKey: USERS_STATS,
    queryFn: async () => {
      const { data } = await api.get("/accounts/stats/users/");
      return data;
    },
    retry: false,
    staleTime: Infinity,
    enabled: Boolean(getAuthData?.accessToken),
  });
};

export const useSignInUser = () => {
  return useMutation({
    mutationFn: async (credentials: SignInDataType): Promise<AuthResponse> => {
      const { data } = await api.post("/accounts/login/", credentials);
      return { user: data.user, accessToken: data.access };
    },
  });
};

export const useSignUpUser = () => {
  return useMutation({
    mutationFn: async (data: SignUpDataType) => {
      const response = await api.post("/accounts/register/", data);
      return { success: true, message: response.data?.message };
    },
  });
};

export const useResendEmailVerificationLink = () => {
  return useMutation({
    mutationFn: async (email: string) => {
      const { data } = await api.post("/accounts/resend-verification/", { email });
      return data;
    },
  });
};

export const useVerifyUserEmail = () => {
  return useMutation({
    mutationFn: async (token: string) => {
      const { data } = await api.post("/accounts/verify-email/", { token });
      return data;
    },
  });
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
