import { useAuthState } from "@/contextproviders/AuthContextProvider";
import { AxiosError } from "axios";
import { Navigate, Outlet } from "react-router";
import { AuthStateCheckLoader } from "../sharedcomponents/AuthStateCheckLoader";

export const RememberAuthState = () => {
  const { currentUser, isLoading } = useAuthState();

  if (isLoading) {
    return <AuthStateCheckLoader />;
  }

  if (!currentUser || currentUser instanceof AxiosError) {
    return <Outlet />;
  }

  return <Navigate to="/userpage/learneractionpage/dashboard" replace />;
};
