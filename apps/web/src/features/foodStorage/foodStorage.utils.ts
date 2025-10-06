import { ProductItem } from "./foodStorage.types";

export interface StatusStyling {
  color: string;
  bgColor: string;
  borderColor: string;
}

export interface NutritionStyling {
  text: string;
  color: string;
  bgColor: string;
}

/**
 * Get status styling based on product status
 */
export const getStatusStyling = (
  status: ProductItem["status"],
): StatusStyling => {
  switch (status) {
    case "EXPIRED":
      return {
        color: "text-red-600",
        bgColor: "bg-red-50",
        borderColor: "border-red-200",
      };
    case "SHORT-TERM":
      return {
        color: "text-yellow-600",
        bgColor: "bg-yellow-50",
        borderColor: "border-yellow-200",
      };
    case "LONG_TERM":
      return {
        color: "text-green-600",
        bgColor: "bg-green-50",
        borderColor: "border-green-200",
      };
  }
};

/**
 * Get nutrition classification styling and display text
 */
export const getNutritionStyling = (
  classification: ProductItem["nutritionClassificationLabel"],
): NutritionStyling => {
  switch (classification) {
    case "high-carb":
      return {
        text: "High Carb",
        color: "text-[#87CEEB]",
        bgColor: "bg-[#87CEEB]/10",
      };
    case "high-protein":
      return {
        text: "High Protein",
        color: "text-[#4A7C59]",
        bgColor: "bg-[#4A7C59]/10",
      };
    case "high-fat":
      return {
        text: "High Fat",
        color: "text-[#FF7F50]",
        bgColor: "bg-[#FF7F50]/10",
      };
  }
};

/**
 * Get display text for product status
 */
export const getStatusText = (status: ProductItem["status"]): string => {
  switch (status) {
    case "EXPIRED":
      return "Expired";
    case "SHORT-TERM":
      return "Expires Soon";
    case "LONG_TERM":
      return "Fresh";
  }
};

/**
 * Validate grab portion amount
 */
export const isValidGrabAmount = (
  amount: string,
  availableGrammage: number,
): boolean => {
  const numAmount = parseInt(amount);
  return !isNaN(numAmount) && numAmount > 0 && numAmount <= availableGrammage;
};

/**
 * Calculate remaining gramature after grabbing a portion
 */
export const calculateRemainingGrammage = (
  currentGrammage: number,
  grabbedAmount: number,
): number => {
  return Math.max(0, currentGrammage - grabbedAmount);
};

export const calculationMacrosBasedOnWeight = (
  itemMacrosPer100g: number,
  grammage: number,
  baseCalculationUnit = 100,
) => {
  //@TODO we should recive that value from user preferences config

  return (itemMacrosPer100g * grammage) / baseCalculationUnit;
};
