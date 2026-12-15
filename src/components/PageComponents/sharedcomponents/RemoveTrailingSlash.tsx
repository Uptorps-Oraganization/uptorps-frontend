import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";

export const RemoveTrailingSlash = ({ children }: { children: ReactNode }) => {
  const location = useLocation();

  if (location.pathname.length > 1 && location.pathname.endsWith("/")) {
    return (
      <Navigate
        to={{
          pathname: location.pathname.slice(0, -1),
          search: location.search,
          hash: location.hash,
        }}
        replace={true}
      />
    );
  }

  return children;
};
