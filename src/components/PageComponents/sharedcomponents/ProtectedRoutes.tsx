import { AuthStateCheckLoader } from "@/components/PageComponents/sharedcomponents/AuthStateCheckLoader";
import { useAuthState } from "@/contextproviders/AuthContextProvider";
import { AxiosError } from "axios";
import { Navigate, Outlet } from "react-router";

export const ProtectedRoutes = () => {
  const { currentUser, isLoading } = useAuthState();

  if (isLoading) {
    return <AuthStateCheckLoader />;
  }

  if (!currentUser || currentUser instanceof AxiosError) {
    return <Navigate to="/auth/signin" replace />;
  }

  return <Outlet />;
};
