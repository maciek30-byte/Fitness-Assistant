import React from 'react';

interface FitnessLevelIndicatorProps {
  fitnessLevel: string;
}

const FitnessLevelIndicator: React.FC<FitnessLevelIndicatorProps> = ({ fitnessLevel }) => {
  const levels = ['Beginner', 'Intermediate', 'Advanced'];

  return (
    <div className="flex gap-1 mt-1 hidden lg:flex">
      {levels.map((level, index) => (
        <div
          key={level}
          className={`w-2 h-2 rounded-full transition-all duration-300 ${
            level === fitnessLevel ||
            (fitnessLevel === 'Advanced' && index <= 2) ||
            (fitnessLevel === 'Intermediate' && index <= 1)
              ? 'bg-[#FFD700]'
              : 'bg-[#E5E5E5]'
          }`}
        />
      ))}
    </div>
  );
};

export { FitnessLevelIndicator };