import { ProductItem } from "../foodStorage.types";

export interface FormState {
  errors: string[];
  success: boolean;
}

export const initialFormState: FormState = {
  errors: [],
  success: false,
};

export interface ParsedForm {
  name: string;
  status: ProductItem["status"];
  nutritionClassificationLabel: ProductItem["nutritionClassificationLabel"];
  novaScale: number;
  grammage: number;
  protein: number;
  carbs: number;
  fat: number;
  kcal: number;
}

export function parseFormData(formData: FormData): ParsedForm {
  const name = (formData.get("name") as string) ?? "";
  const status = (formData.get("status") as ProductItem["status"]) ?? "long-term";
  const nutritionClassificationLabel = (formData.get("nutritionClassificationLabel") as ProductItem["nutritionClassificationLabel"]) ?? "high-protein";
  const novaScale = Number.parseInt((formData.get("novaScale") as string) ?? "0", 10);
  const grammage = Number.parseFloat((formData.get("grammage") as string) ?? "0");
  const protein = Number.parseFloat((formData.get("protein") as string) ?? "0");
  const carbs = Number.parseFloat((formData.get("carbs") as string) ?? "0");
  const fat = Number.parseFloat((formData.get("fat") as string) ?? "0");
  const kcal = Number.parseFloat((formData.get("kcal") as string) ?? "0");

  return {
    name,
    status,
    nutritionClassificationLabel,
    novaScale,
    grammage,
    protein,
    carbs,
    fat,
    kcal,
  };
}

export function validateParsedForm(values: ParsedForm): string[] {
  const errors: string[] = [];

  if (!values.name?.trim()) {
    errors.push("ProductService name is required");
  }

  if (!Number.isFinite(values.kcal) || values.kcal <= 0) {
    errors.push("Calories must be a positive number");
  }

  if (!Number.isFinite(values.grammage) || values.grammage <= 0) {
    errors.push("Grammage must be a positive number");
  }

  return errors;
}

export function buildProductItem(values: ParsedForm): ProductItem {
  return {
    id: `product_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    name: values.name,
    status: values.status,
    nutritionClassificationLabel: values.nutritionClassificationLabel,
    novaScale: values.novaScale,
    macroPer100g: {
      protein: values.protein,
      carbs: values.carbs,
      fat: values.fat,
      kcal: values.kcal,
    },
    grammageAmount: values.grammage,
  };
}


