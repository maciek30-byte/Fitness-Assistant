import React from "react";
import { Award, Heart, Leaf, Shield } from "lucide-react";
import { StatCard } from "./StatCard";

interface StatsGridProps {
  currentStreak: number;
  longestStreak: number;
}

const StatsGrid: React.FC<StatsGridProps> = ({
  currentStreak,
  longestStreak
}) => {
  return (
    <div className="flex gap-3">
      <StatCard
        icon={Heart}
        iconColor="text-[#4A7C59]"
        value={currentStreak}
        label="Current Streak"
        gradientFrom="rgba(74, 124, 89, 0.1)"
        gradientTo="rgba(74, 124, 89, 0.05)"
      />

      <StatCard
        icon={Award}
        iconColor="text-[#87CEEB]"
        value={longestStreak}
        label="Longest Streak"
        gradientFrom="rgba(135, 206, 235, 0.1)"
        gradientTo="rgba(135, 206, 235, 0.05)"
      />

      <StatCard
        icon={Leaf}
        iconColor="text-[#FFD700]"
        value="85%"
        label="Health Score"
        gradientFrom="rgba(255, 215, 0, 0.1)"
        gradientTo="rgba(255, 215, 0, 0.05)"
      />

      <StatCard
        icon={Shield}
        iconColor="text-[#FF7F50]"
        value="24"
        label="Days Active"
        gradientFrom="rgba(255, 127, 80, 0.1)"
        gradientTo="rgba(255, 127, 80, 0.05)"
      />
    </div>
  );
};

export { StatsGrid };