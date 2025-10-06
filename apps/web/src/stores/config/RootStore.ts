import { createContext } from "react";

import { ErrorStore } from "../error/error.store";
import { FoodStorageStores } from "../foodStorage/foodStorage.stores";



export class RootStore {
  foodStorageStore = new FoodStorageStores();
  errorsStore = new ErrorStore();
}

export const RootStoreContext = createContext<RootStore | null>(null);
