import { createBrowserRouter } from "react-router";

import { OverView } from "../features/overview/OverView";
import { ShoppingList } from "../features/shoppingList/ShoppingList";
import FoodStoragePage from "../pages/FoodStorage.page";
import ChatAssistantPage from "../pages/ChatAssistant.page";
import { Layout } from "../widgets/Layout";
import { Tutorial } from "../features/tutorial/Tutorial";
import { ROUTE_PATH } from "../widgets/navigation/navigation.const";
import { RouteErrorBoundary } from "../shared/errorBoundary";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        index: true,
        element: <Tutorial />,
      },
      {
        path: ROUTE_PATH.storage,
        element: <FoodStoragePage />,
      },
      {
        path: ROUTE_PATH.planer,
        element: <ChatAssistantPage />,
      },
      {
        path: ROUTE_PATH.overview,
        element: <OverView />,
      },
      {
        path: ROUTE_PATH.shoppingList,
        element: <ShoppingList />,
      },
    ],
  },
]);
