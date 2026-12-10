import { getNewAccessToken } from "@/api/requests/getNewAccessToken";
import type { SignUpDataType } from "@/typesnschemas/schemas/AuthSchemas";
import { useQuery } from "@tanstack/react-query";
import { api } from "../mainapisetup";

export const useAuthQuery = () =>
  useQuery({
    queryKey: ["currentUser"],
    queryFn: getNewAccessToken,
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: 60 * 60 * 1000,
  });

export const registerUser = async (data: SignUpDataType) => {
  try {
    const response = await api.post("/accounts/register/", data);
    return { success: true, message: response.data?.message };
  } catch (error: any) {
    const errorMessage = error.response?.data?.email?.[0];
    return { success: false, message: errorMessage };
  }
};
