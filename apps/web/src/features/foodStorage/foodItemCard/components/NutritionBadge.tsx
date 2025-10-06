import { ProductItem } from "../../foodStorage.types";
import { getNutritionStyling } from "../../foodStorage.utils";

type NutritionBadgeProps = {
  nutritionClassificationLabel: ProductItem["nutritionClassificationLabel"];
};

export const NutritionBadge = ({ nutritionClassificationLabel }: NutritionBadgeProps) => {
  const nutritionStyling = getNutritionStyling(nutritionClassificationLabel);

  return (
    <div className="mb-4">
      <span className={ `px-3 py-1 rounded-full text-xs font-medium ${nutritionStyling.color} ${nutritionStyling.bgColor}` }>{ nutritionStyling.text }</span>
    </div>
  );
};