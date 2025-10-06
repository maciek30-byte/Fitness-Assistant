import { useLocation } from "react-router";

import { FilterBar } from "../filterBar/FilterBar";

import { shouldShowFilterBar } from "./navigation.utils";
import { NavigationList } from "./components/NavigationList";

export const NavigationBar = () => {
  const location = useLocation();

  return (
    <>
      <div className="hidden md:flex flex-col gap-4 lg:w-full lg:h-full bg-white shadow-xl border-r border-[#E5E5E5] h-dvh">
        { /*<SidebarHeader />*/ }
        <NavigationList />
        { shouldShowFilterBar(location.pathname) && <FilterBar /> }
      </div>

      { /*<MobileNavigationBar navigationItems={ NAVIGATION_ROUTES } activeTab={ activeTab } handleTabClick={ handleTabClick } />*/ }
    </>
  );
};

