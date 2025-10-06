import { calculationMacrosBasedOnWeight } from "../../foodStorage.utils";
import { ProductItem } from "../../foodStorage.types";

type MacroGridProps = {
  macroPer100g: ProductItem["macroPer100g"];
  grammageAmount: number;
};

export const MacroGrid = ({ macroPer100g, grammageAmount }: MacroGridProps) => {
  return (
    <div className="grid grid-cols-2 gap-3 mb-4 flex-1 min-h-0">
      <div className="bg-ui-tileBg rounded-lg p-3 border border-gray-100">
        <div className="text-xs text-gray-500 mb-1">Protein</div>
        <div className="text-sm font-semibold text-[#4A7C59]">{ calculationMacrosBasedOnWeight(macroPer100g.protein, grammageAmount) }g</div>
      </div>
      <div className="bg-ui-tileBg rounded-lg p-3 border border-gray-100">
        <div className="text-xs text-gray-500 mb-1">Carbs</div>
        <div className="text-sm font-semibold text-[#87CEEB]">{ calculationMacrosBasedOnWeight(macroPer100g.carbs, grammageAmount) }g</div>
      </div>
      <div className="bg-ui-tileBg rounded-lg p-3 border border-gray-100">
        <div className="text-xs text-gray-500 mb-1">Fat</div>
        <div className="text-sm font-semibold text-[#FF7F50]">{ calculationMacrosBasedOnWeight(macroPer100g.fat, grammageAmount) }g</div>
      </div>
      <div className="bg-ui-tileBg rounded-lg p-3 border border-gray-100">
        <div className="text-xs text-gray-500 mb-1">Calories</div>
        <div className="text-sm font-semibold text-[#FFD700]">{ calculationMacrosBasedOnWeight(macroPer100g.kcal, grammageAmount) } kcal</div>
      </div>
    </div>
  );
};