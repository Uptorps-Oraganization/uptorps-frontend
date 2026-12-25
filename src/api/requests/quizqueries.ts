import type { QuizConfigDataType } from "@/typesnschemas/types/DataTypes";
import { useQuery } from "@tanstack/react-query";
import { api } from "../mainapisetup";

export const useGetQuizConfigData = () =>
  useQuery({
    queryKey: ["quizConfigData"],
    queryFn: async () => {
      const { data } = await api.get<QuizConfigDataType[]>("/quizz/data-chain/");
      return data;
    },
    staleTime: Infinity,
    retry: false,
  });
