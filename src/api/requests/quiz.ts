import type { QuizCreationType } from "@/typesnschemas/schemas/QuizSchema";
import type { QuizConfigDataType } from "@/typesnschemas/types/DataTypes";
import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "../mainapisetup";

export const QUIZ_CONFIG_DATA = ["quiz_config_data"] as const;

export const useQuizStats = () =>
  useQuery({
    queryKey: ["quiz_stats"],
    queryFn: async () => {
      const { data } = await api.get("/quizz/stats/");
      return data;
    },
    retry: false,
    staleTime: Infinity,
  });

export const useQuizConfigData = () =>
  useQuery({
    queryKey: QUIZ_CONFIG_DATA,
    queryFn: async () => {
      const { data } = await api.get<QuizConfigDataType[]>("/quizz/data-chain/");
      return data;
    },
    staleTime: Infinity,
    retry: false,
    refetchOnWindowFocus: false,
  });

export const useAddLevel = () =>
  useMutation({
    mutationFn: async (requestData: { name: string; difficulty: string }) => {
      const { data } = await api.post("/quizz/level/", requestData);
      return data;
    },
  });

export const useEditLevel = () =>
  useMutation({
    mutationFn: async (requestData: { pk: number; name: string; difficulty: string }) => {
      const { data } = await api.put(`/quizz/level/`, requestData);
      return data;
    },
  });

export const useDeleteLevel = () =>
  useMutation({
    mutationFn: async (requestData: { difficulty: string; level: string }) => {
      const { data } = await api.delete(`/quizz/level/`, {
        params: { difficulty: requestData.difficulty, level: requestData.level },
      });
      return data;
    },
  });

export const useAddProgramme = () =>
  useMutation({
    mutationFn: async (requestData: { name: string; difficulty: string; level: string }) => {
      const { data } = await api.post("/quizz/programme/", requestData);
      return data;
    },
  });

export const useEditProgramme = () =>
  useMutation({
    mutationFn: async (requestData: { pk: number; name: string; difficulty: string; level: string }) => {
      const { data } = await api.put("/quizz/programme/", requestData);
      return data;
    },
  });

export const useDeleteProgramme = () =>
  useMutation({
    mutationFn: async (requestData: { difficulty: string; level: string; programme: string }) => {
      const { data } = await api.delete("/quizz/programme/", {
        params: { difficulty: requestData.difficulty, level: requestData.level, programme: requestData.programme },
      });
      return data;
    },
  });

export const useAddCourse = () =>
  useMutation({
    mutationFn: async (requestData: { name: string; difficulty: string; level: string; programme: string }) => {
      const { data } = await api.post("/quizz/course/", requestData);
      return data;
    },
  });

export const useEditCourse = () =>
  useMutation({
    mutationFn: async (requestData: { pk: number; name: string; difficulty: string; level: string; programme: string }) => {
      const { data } = await api.put("/quizz/course/", requestData);
      return data;
    },
  });

export const useDeleteCourse = () =>
  useMutation({
    mutationFn: async (requestData: { difficulty: string; level: string; programme: string; course: string }) => {
      const { data } = await api.delete("/quizz/course/", {
        params: { difficulty: requestData.difficulty, level: requestData.level, programme: requestData.programme, course: requestData.course },
      });
      return data;
    },
  });

export const useCreateQuiz = () =>
  useMutation({
    mutationFn: async (requestData: QuizCreationType) => {
      const { data } = await api.post("/quizz/quiz/", requestData);
      return data;
    },
  });
