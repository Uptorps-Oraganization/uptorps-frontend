import { useAuthState } from "@/contextproviders/AuthContextProvider";
import type { UserRoles } from "@/typesnschemas/types/DataTypes";
import { AxiosError } from "axios";
import { Navigate, Outlet } from "react-router";
import { AuthStateCheckLoader } from "../sharedcomponents/AuthStateCheckLoader";

export const RememberAuthState = () => {
  const { isLoading, getAuthData } = useAuthState();

  if (isLoading) {
    return <AuthStateCheckLoader showText={true} />;
  }

  const authData = getAuthData;
  if (!authData || authData instanceof AxiosError) {
    return <Outlet />;
  }

  const redirectRoutes: Record<UserRoles, string> = {
    STUDENT: "/accesspage/student/dashboard",
    TEACHER: "/accesspage/teacher/dashboard",
    ADMIN: "/adminpage/dashboard",
  };

  if (!authData.user.role) {
    return <Navigate to={redirectRoutes["ADMIN"]} replace />;
  }

  return <Navigate to={redirectRoutes[authData.user.role]} replace />;
};
