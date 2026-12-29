import { AuthStateCheckLoader } from "@/components/PageComponents/sharedcomponents/AuthStateCheckLoader";
import { useAuthState } from "@/contextproviders/AuthContextProvider";
import { AxiosError } from "axios";
import { Navigate, Outlet } from "react-router";

export const ProtectedRoutes = () => {
  const { isLoading, getAuthData } = useAuthState();

  if (isLoading) {
    return <AuthStateCheckLoader showText={false} />;
  }

  const authData = getAuthData;
  if (!authData || authData instanceof AxiosError) {
    return <Navigate to={"/auth/signin"} replace />;
  }

  return <Outlet />;
};
