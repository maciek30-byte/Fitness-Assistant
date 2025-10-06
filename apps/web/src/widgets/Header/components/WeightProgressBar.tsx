import React from 'react';

interface WeightProgressBarProps {
  progress: number;
  isGoalReached: boolean;
}

const WeightProgressBar: React.FC<WeightProgressBarProps> = ({ progress, isGoalReached }) => {
  return (
    <div className="flex items-center gap-1 mt-1 hidden lg:flex">
      <div className="w-full bg-[#E5E5E5] rounded-full h-1.5">
        <div
          className={`h-1.5 rounded-full transition-all duration-500 ${
            isGoalReached ? 'bg-[#4A7C59]' : 'bg-[#87CEEB]'
          }`}
          style={{ width: `${Math.min(Math.abs(progress), 100)}%` }}
        ></div>
      </div>
    </div>
  );
};

export { WeightProgressBar };