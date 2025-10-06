import { BarChart3, Calendar, Package, ShoppingCart, Axe } from "lucide-react";


//@TODO first render should Be tutorial, after user use our app more than once it should be Storage

export const ROUTE_PATH = {
  home: "/",
  storage: "/storage",
  planer: "/planer",
  overview: "/overview",
  tutorial: "/tutorial",
  shoppingList: "/shoppingList",
} as const;

export type RoutePathTypes = (typeof ROUTE_PATH)[keyof typeof ROUTE_PATH];

export const NAVIGATION_ROUTES =
  [
  {
    id: "homePage",
    label: "Tutorial",
    icon : Axe,
    description: "Your first steps",
    route: ROUTE_PATH.home
  },
  {
    id: "storage",
    label: "Storage",
    icon: Package,
    description: "Manage your food inventory",
    route: ROUTE_PATH.storage
  },
  {
    id: "planner",
    label: "Planner",
    icon: Calendar,
    description: "Plan your meals",
    route: ROUTE_PATH.planer
  },
  {
    id: "shoppingList",
    label: "Shop List",
    icon: ShoppingCart,
    description: "Shopping list & items",
    route: ROUTE_PATH.shoppingList
  },
  {
    id: "overview",
    label: "Week overview",
    icon: BarChart3,
    description: "Weekly nutrition overview",
    route: ROUTE_PATH.overview
  },
] as const;

export type NavItemId = typeof NAVIGATION_ROUTES[number]["id"];