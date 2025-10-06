import { Activity } from "lucide-react";
import { observer } from "mobx-react-lite";

import { useRootStore } from "../../../stores/hooks/useRootStore";

import { SummaryCard } from "./summaryCard/SummaryCard";

export const MacroSummary = observer(() => {
  const {
    foodStorageStore: { summaryMacroCalculation },
  } = useRootStore();

  return (
    <div className="bg-gradient-to-br from-[#87CEEB]/10 to-[#4A7C59]/10 rounded-3xl p-6">
      <div className="flex items-center justify-center gap-2 mb-6">
        <Activity className="text-[#4A7C59]" size={ 24 } />
        <h2 className="text-xl font-bold text-[#333333]">Storage Macro Summary</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <SummaryCard label="Total Protein" gramAmount={ summaryMacroCalculation.protein } />
        <SummaryCard label="Total Carbs" gramAmount={ summaryMacroCalculation.carbs } />
        <SummaryCard label="Total Fat" gramAmount={ summaryMacroCalculation.fat } />
        <SummaryCard label="Total Calories" gramAmount={ summaryMacroCalculation.kcal } />
      </div>
    </div>
  );
});
