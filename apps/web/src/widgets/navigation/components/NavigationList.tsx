import { useLocation, useNavigate } from "react-router";
import { useCallback } from "react";

import { NAVIGATION_ROUTES, RoutePathTypes } from "../navigation.const";
import { getActiveNavIdFromPathname } from "../navigation.utils";

import { NavigationItem } from "./NavigationItem";

const NavigationList = () => {
  const location = useLocation();
  const navigate = useNavigate();


  const activeNavId = getActiveNavIdFromPathname(location.pathname);

  const handleTabClick = useCallback((routePath: RoutePathTypes) => {
    navigate(routePath);
  }, [navigate]);

  return (
    <>
      { NAVIGATION_ROUTES.map(({ id, label, icon, description, route }) => (
        <NavigationItem key={ id } label={ label } icon={ icon } description={ description } isActive={ activeNavId === id } onTabClick={ () => handleTabClick(route) } />
      )) }
    </>
  );
};

export { NavigationList };
