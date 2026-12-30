import { useAuthState } from "@/contextproviders/AuthContextProvider";
import { useQuery } from "@tanstack/react-query";
import { api } from "../mainapisetup";

export const useRevenueStats = () => {
  const { getAuthData } = useAuthState();

  return useQuery({
    queryKey: ["revenue_stats"],
    queryFn: async () => {
      const { data } = await api.get("/wallet/revenue/stats/");
      return data;
    },
    retry: false,
    staleTime: Infinity,
    enabled: Boolean(getAuthData?.accessToken),
  });
};

export const useRevenueMetrics = () => {
  const { getAuthData } = useAuthState();

  return useQuery({
    queryKey: ["revenue_metrics"],
    queryFn: async () => {
      const { data } = await api.get("/wallet/revenue/metrics/");
      return data;
    },
    retry: false,
    staleTime: Infinity,
    enabled: Boolean(getAuthData?.accessToken),
  });
};
