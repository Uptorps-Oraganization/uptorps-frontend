import { useAuthState } from "@/contextproviders/AuthContextProvider";
import type { QuizConfigDataType } from "@/typesnschemas/types/DataTypes";
import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "../mainapisetup";

export const QUIZ_CONFIG_DATA = ["quiz_config_data"] as const;
export const QUIZ_STATS = ["quiz_stats"] as const;

export const useQuizStats = () => {
  const { getAuthData } = useAuthState();

  return useQuery({
    queryKey: QUIZ_STATS,
    queryFn: async () => {
      const { data } = await api.get("/quizz/stats/");
      return data;
    },
    retry: false,
    staleTime: Infinity,
    enabled: Boolean(getAuthData?.accessToken),
  });
};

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

export const useAddLevel = () => {
  return useMutation({
    mutationFn: async (requestData: { name: string; difficulty: string }) => {
      const { data } = await api.post("/quizz/level/", requestData);
      return data;
    },
  });
};

export const useEditLevel = () => {
  return useMutation({
    mutationFn: async (requestData: { pk: number; name: string; difficulty: string }) => {
      const { data } = await api.put(`/quizz/level/`, requestData);
      return data;
    },
  });
};

export const useDeleteLevel = () => {
  return useMutation({
    mutationFn: async (requestData: { difficulty: string; level: string }) => {
      const { data } = await api.delete(`/quizz/level/`, {
        params: { difficulty: requestData.difficulty, level: requestData.level },
      });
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

export const useEditProgramme = () => {
  return useMutation({
    mutationFn: async (requestData: { pk: number; name: string; difficulty: string; level: string }) => {
      const { data } = await api.put("/quizz/programme/", requestData);
      return data;
    },
  });
};

export const useDeleteProgramme = () => {
  return useMutation({
    mutationFn: async (requestData: { difficulty: string; level: string; programme: string }) => {
      const { data } = await api.delete("/quizz/programme/", {
        params: { difficulty: requestData.difficulty, level: requestData.level, programme: requestData.programme },
      });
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

export const useEditCourse = () => {
  return useMutation({
    mutationFn: async (requestData: { pk: number; name: string; difficulty: string; level: string; programme: string }) => {
      const { data } = await api.put("/quizz/course/", requestData);
      return data;
    },
  });
};

export const useDeleteCourse = () => {
  return useMutation({
    mutationFn: async (requestData: { difficulty: string; level: string; programme: string; course: string }) => {
      const { data } = await api.delete("/quizz/course/", {
        params: { difficulty: requestData.difficulty, level: requestData.level, programme: requestData.programme, course: requestData.course },
      });
      return data;
    },
  });
};
