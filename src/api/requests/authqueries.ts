import { getNewAccessFromRefresh } from "@/api/requests/getNewAccessToken";
import type { SignInDataType, SignUpDataType } from "@/typesnschemas/schemas/AuthSchemas";
import { useQuery } from "@tanstack/react-query";
import { api } from "../mainapisetup";

export const useAuthQuery = () =>
  useQuery({
    queryKey: ["currentUser"],
    queryFn: getNewAccessFromRefresh,
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: 60 * 60 * 1000,
  });

export const signUpUser = async (data: SignUpDataType) => {
  try {
    const response = await api.post("/accounts/register/", data);
    return { success: true, message: response.data?.message };
  } catch (error: any) {
    const errorMessage = error.response?.data?.email?.[0];
    return { success: false, message: errorMessage };
  }
};

export const signInUser = async (data: SignInDataType) => {
  try {
    const response = await api.post("/accounts/login/", data);
    return { success: true, userData: response.data };
  } catch (error: any) {
    const errorMessage = error.response?.data?.detail?.[0];
    return { success: false, message: errorMessage };
  }
};


