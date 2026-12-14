import { useAuthState } from "@/contextproviders/AuthContextProvider";
import { queryClient } from "@/contextproviders/QueryProvider";
import type { AuthResponse } from "@/typesnschemas/types/DataTypes";
import axios from "axios";
import { useEffect, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { api } from "./mainapisetup";
import { AUTH_QUERY_KEY } from "./requests/authqueries";

const apiBaseURL = import.meta.env.VITE_API_BASE_URL;

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve(token);
    }
  });

  failedQueue = [];
};

export const AuthInterceptorManager = ({ children, redirectUrl = "" }: { children: ReactNode; redirectUrl: string }) => {
  const navigate = useNavigate();
  const { accessToken } = useAuthState();

  useEffect(() => {
    const requestInterceptor = api.interceptors.request.use(
      (config) => {
        if (accessToken) {
          config.headers["Authorization"] = `Bearer ${accessToken}`;
        }
        return config;
      },
      (err) => Promise.reject(err),
    );

    const responseInterceptor = api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
          if (isRefreshing) {
            return new Promise((resolve, reject) => {
              failedQueue.push({ resolve, reject });
            })
              .then((token) => {
                originalRequest.headers["Authorization"] = `Bearer ${token}`;
                return api(originalRequest);
              })
              .catch((err) => {
                throw err;
              });
          }

          originalRequest._retry = true;
          isRefreshing = true;

          return new Promise((resolve, reject) => {
            axios
              .post(`${apiBaseURL}/accounts/refresh/`, {}, { withCredentials: true })
              .then(({ data }: { data: AuthResponse }) => {
                const newAccessToken = data?.access;

                queryClient.setQueryData(AUTH_QUERY_KEY, (oldData: any) => ({
                  ...oldData,
                  access: newAccessToken,
                  user: data.user ?? oldData?.user,
                }));

                processQueue(null, newAccessToken);

                originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
                resolve(api(originalRequest));
              })
              .catch((err) => {
                processQueue(err, null);

                queryClient.setQueryData(AUTH_QUERY_KEY, null);

                navigate(redirectUrl, { replace: true });

                reject(err);
              })
              .finally(() => {
                isRefreshing = false;
              });
          });
        }

        return Promise.reject(error);
      },
    );

    return () => {
      api.interceptors.request.eject(requestInterceptor);
      api.interceptors.response.eject(responseInterceptor);
    };
  }, [accessToken, navigate, redirectUrl]);

  return <>{children}</>;
};
