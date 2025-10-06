import React from 'react';
import { Target, TrendingUp, Activity } from 'lucide-react';
import { StatCard } from './StatCard';
import { WeightProgressBar } from './WeightProgressBar';
import { FitnessLevelIndicator } from './FitnessLevelIndicator';

interface StatsSectionProps {
  currentWeight: number;
  weightGoal: number;
  fitnessLevel: string;
  weightProgress: number;
  isGoalReached: boolean;
}

const StatsSection: React.FC<StatsSectionProps> = ({
  currentWeight,
  weightGoal,
  fitnessLevel,
  weightProgress,
  isGoalReached
}) => {
  return (
    <div className="flex gap-3">
      <StatCard
        icon={Target}
        iconColor="text-[#4A7C59]"
        label="Current Weight"
        value={`${currentWeight} kg`}
        bgColor="bg-gradient-to-br from-[#4A7C59]/10 to-[#4A7C59]/5"
      />

      <StatCard
        icon={TrendingUp}
        iconColor="text-[#87CEEB]"
        label="Weight Goal"
        value={`${weightGoal} kg`}
        bgColor="bg-gradient-to-br from-[#87CEEB]/10 to-[#87CEEB]/5"
      >
        <WeightProgressBar progress={weightProgress} isGoalReached={isGoalReached} />
      </StatCard>

      <StatCard
        icon={Activity}
        iconColor="text-[#FFD700]"
        label="Fitness Level"
        value={fitnessLevel}
        bgColor="bg-gradient-to-br from-[#FFD700]/10 to-[#FFD700]/5"
      >
        <FitnessLevelIndicator fitnessLevel={fitnessLevel} />
      </StatCard>
    </div>
  );
};

export { StatsSection };