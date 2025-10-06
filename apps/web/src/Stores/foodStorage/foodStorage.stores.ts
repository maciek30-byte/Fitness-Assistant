import { makeAutoObservable } from "mobx";

import { STORAGE_ITEMS_MOCK } from "../../mocks/STORAGEITEMS";
import { FilterOptions, ProductItem, SortOptions, SummaryMacro } from "../../features/foodStorage/foodStorage.types";
import { calculationMacrosBasedOnWeight } from "../../features/foodStorage/foodStorage.utils";


export class FoodStorageStores {
  productList: ProductItem[] = STORAGE_ITEMS_MOCK;
  filterOptions: FilterOptions | "none" = "none";
  sortOptions: SortOptions | "none" = "none";
  hasActiveFilters = this.sortOptions !== "none" && this.filterOptions !== "none";

  constructor() {
    makeAutoObservable(this);
  }

  addItem(item: ProductItem) {
    //@TODO add validation for the same item (name and id)//
    this.productList = [item, ...this.productList];
  }

  utiliseItem(selectedId: ProductItem["id"]) {
    this.productList = this.productList.filter((item) => item.id !== selectedId);
  }

  get filteredList() {
    if (this.filterOptions!=="none"){
      return this.productList.filter((({ nutritionClassificationLabel })=>(nutritionClassificationLabel === this.filterOptions)))
    }

    return this.productList;
  }

  clearFilters() {
    this.filterOptions = "none";
    this.sortOptions = "none";
  }

  grabPortion(id: ProductItem["id"], amount: number) {
    this.productList = this.productList.map((product) => (product.id === id ? { ...product, grammageAmount: product.grammageAmount - amount } : product));
  }

  get summaryMacroCalculation(): SummaryMacro {
    //@TODO optimise performance of this calculation, calculation should be atomic
    return this.productList.reduce(
      (total, item) => {
        return {
          kcal: total.kcal + calculationMacrosBasedOnWeight(item.macroPer100g.kcal, item.grammageAmount),
          protein: total.protein + calculationMacrosBasedOnWeight(item.macroPer100g.protein, item.grammageAmount),
          carbs: total.carbs + calculationMacrosBasedOnWeight(item.macroPer100g.carbs, item.grammageAmount),
          fat: total.fat + calculationMacrosBasedOnWeight(item.macroPer100g.fat, item.grammageAmount),
        };
      },
      {
        kcal: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
      }
    );
  }
}
