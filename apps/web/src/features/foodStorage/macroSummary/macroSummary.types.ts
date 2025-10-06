export type ProductCategory = "HIGH-CARB" | "HIGH-PROTEIN" | "HIGH-FAT";

export interface MacroInGrams {
  protein: number;
  carbs: number;
  fat: number;
  kcal: number;
}

export interface ItemCardProps {
  id: string;
  name: string;
  expirationDate: Date;
  grammage: number;
  macro: MacroInGrams;
  category: ProductCategory;
  onGrabPortion: (id: string, amount: number) => void;
  onUtilise: (id: string) => void;
}

export interface MacroSummaryProps {
  items: ItemCardProps[];
}
