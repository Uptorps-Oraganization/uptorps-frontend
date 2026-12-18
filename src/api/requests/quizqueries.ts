import { useQuery } from "@tanstack/react-query";
import { api } from "../mainapisetup";

export const useGetQuizConfigData = () =>
  useQuery({
    queryKey: ["quizConfigData"],
    queryFn: async () => {
      const response = await api.get("/quizz/data-chain/");
      return response.data;
    },
    staleTime: Infinity,
    retry: false,
    refetchOnWindowFocus: false,
  });
