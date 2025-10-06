interface Macro {
  protein: number;
  kcal: number;
  fat: number;
  carbs: number;
}

export interface SummaryMacro {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
}
export type FilterOptions =  "high-protein" | "high-carb" | "high-fat"
export type SortOptions = "name" | "expiration" | "grammage";

export interface ProductItem {
  id: string;
  name: string;
  status: "expired" | "short-term" | "long-term";
  nutritionClassificationLabel: "high-protein" | "high-carb" | "high-fat"
  novaScale: number;
  macroPer100g: Macro;
  grammageAmount: number
}
