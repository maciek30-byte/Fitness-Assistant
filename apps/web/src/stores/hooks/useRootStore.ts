import { useContext } from "react";

import { RootStore, RootStoreContext } from "../config/RootStore";


export const useRootStore = (): RootStore => {
  const context = useContext(RootStoreContext);

  if (!context) {
    throw new Error("useStores must be used within a StoreProvider");
  }

  return context;
};
