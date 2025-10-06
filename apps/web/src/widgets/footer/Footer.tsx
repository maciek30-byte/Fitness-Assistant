import { ConsistencyProgress } from "./components";

export const Footer = () => {
  const consistencyData = {
    currentStreak: 12,
    longestStreak: 28,
    weeklyGoal: 7,
    completedDays: 5,
  };

  return (
    <div className="flex items-center justify-between w-full" >
      <ConsistencyProgress completedDays={ consistencyData.completedDays } weeklyGoal={ consistencyData.weeklyGoal } />
      { /*<StatsGrid* placeholder for now /}
      { /*  currentStreak={ consistencyData.currentStreak }*/ }
      { /*  longestStreak={ consistencyData.longestStreak }*/ }
      { /*/>*/ }
    </div>
  );
};
