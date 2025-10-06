import React from "react";
import { Award } from "lucide-react";

interface ConsistencyProgressProps {
  completedDays: number;
  weeklyGoal: number;
}

const ConsistencyProgress: React.FC<ConsistencyProgressProps> = ({
  completedDays,
  weeklyGoal
}) => {
  const weeklyProgress = (completedDays / weeklyGoal) * 100;

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <Award className="text-[#4A7C59]" size={16} />
        <span className="text-sm font-semibold text-[#333333] hidden lg:inline">
          Weekly Consistency
        </span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-24 lg:w-32 bg-[#E5E5E5] rounded-full h-2">
          <div
            className="bg-gradient-to-r from-[#4A7C59] to-[#87CEEB] h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${weeklyProgress}%` }}
          />
        </div>
        <span className="text-xs text-[#666666]">
          {completedDays}/{weeklyGoal} days
        </span>
      </div>
    </div>
  );
};

export { ConsistencyProgress };