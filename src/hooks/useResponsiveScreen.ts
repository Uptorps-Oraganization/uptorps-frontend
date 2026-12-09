import { useMediaQuery } from "react-responsive";

export const useResponsiveScreen = () => {
  const isSmallScreen = useMediaQuery({ query: "(max-width: 639px)" });
  const isMediumScreen = useMediaQuery({
    query: "(min-width: 640px) and (max-width: 1023px)",
  });
  const isLargeScreen = useMediaQuery({ query: "(min-width: 1024px)" });

  return {
    isSmallScreen,
    isMediumScreen,
    isLargeScreen,
  };
};
