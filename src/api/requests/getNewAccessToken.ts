import { api } from "../mainapisetup";

export const getNewAccessFromRefresh = async () => {
  const response = await api.post("/accounts/refresh/");
  return response.data;
};
