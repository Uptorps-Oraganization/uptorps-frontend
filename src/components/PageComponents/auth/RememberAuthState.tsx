import { useAuthState } from "@/contextproviders/AuthContextProvider";
import type { UserRoles } from "@/typesnschemas/types/DataTypes";
import { AxiosError } from "axios";
import { Navigate, Outlet } from "react-router";
import { AuthStateCheckLoader } from "../sharedcomponents/AuthStateCheckLoader";

export const RememberAuthState = () => {
  const { isLoading, getAuthData } = useAuthState();

  if (isLoading) {
    return <AuthStateCheckLoader showText={false} />;
  }

  const authData = getAuthData;
  if (!authData || authData instanceof AxiosError) {
    return <Outlet />;
  }

  const redirectRoutes: Record<UserRoles, string> = {
    STUDENT: "/userpage/learneractionpage/dashboard",
    TEACHER: "/userpage/tutoractionpage/dashboard",
    ADMIN: "/adminpage/dashboard",
  };

  if (!authData.user.role) {
    return <Navigate to={redirectRoutes["ADMIN"]} replace />;
  }

  return <Navigate to={redirectRoutes[authData.user.role]} replace />;
};
