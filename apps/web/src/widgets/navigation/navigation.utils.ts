import { NavItemId, NAVIGATION_ROUTES } from "./navigation.const";

export const getActiveNavIdFromPathname = (pathname: string): NavItemId | null => {
  const matchingRoute = NAVIGATION_ROUTES.find(route => route.route === pathname);
  return matchingRoute?.id ?? null;
};

export const shouldShowFilterBar = (pathname: string): boolean => {
  const activeNavId = getActiveNavIdFromPathname(pathname);
  return activeNavId === "storage";
};