import type { QuizConfigDataType } from "@/typesnschemas/types/DataTypes";
import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "../mainapisetup";

export const useQuizConfigData = () =>
  useQuery({
    queryKey: ["quizConfigData"],
    queryFn: async () => {
      const { data } = await api.get<QuizConfigDataType[]>("/quizz/data-chain/");
      return data;
    },
    staleTime: Infinity,
    retry: false,
  });

export const useAddLevel = () => {
  return useMutation({
    mutationFn: async (requestData: { name: string; difficulty: string }) => {
      const { data } = await api.post("/quizz/level/", requestData);
      return data;
    },
  });
};

export const useDeleteLevel = () => {
  return useMutation({
    mutationFn: async (difficulty: string) => {
      const { data } = await api.delete(`/quizz/level/`, { params: { difficulty } });
      return data;
    },
  });
};

export const useAddProgramme = () => {
  return useMutation({
    mutationFn: async (requestData: { name: string; difficulty: string; level: string }) => {
      const { data } = await api.post("/quizz/programme/", requestData);
      return data;
    },
  });
};

export const useAddCourse = () => {
  return useMutation({
    mutationFn: async (requestData: { name: string; difficulty: string; level: string; programme: string }) => {
      const { data } = await api.post("/quizz/course/", requestData);
      return data;
    },
  });
};
