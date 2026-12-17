import { api } from "../mainapisetup";

export const getQuizConfigData = async () => {
  try {
    const response = await api.get("/quizz/data-chain/");
    return { success: true, configData: response.data };
  } catch (error: any) {
    const errorMessage = error.response?.data;
    return { success: false, message: errorMessage };
  }
};
