import type { QuizConfigDataType } from "@/typesnschemas/types/DataTypes";
import { useMutation, useQuery } from "@tanstack/react-query";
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



export const useAddLevel = () => {
  return useMutation({
    mutationFn: async (requestData: { name: string; difficulty: string }) => {
      const { data } = await api.post("/quizz/level/", requestData);
      return data;
    }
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
