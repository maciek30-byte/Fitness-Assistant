import { createRoot } from "react-dom/client";
import "./style.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { RouterProvider } from "react-router/dom";

import { StoreProvider } from "./app/storeProvider";
import { router } from "./app/routerConfig";
import { ErrorBoundary } from "./shared/errorBoundary";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
      retry: 3,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
    },
  },
});

createRoot(document.getElementById("app")!).render(
  <ErrorBoundary>
    <StoreProvider>
      <QueryClientProvider client={ queryClient }>
        <RouterProvider router={ router } />
        <ReactQueryDevtools initialIsOpen={ false } />
      </QueryClientProvider>
    </StoreProvider>
  </ErrorBoundary>
);
