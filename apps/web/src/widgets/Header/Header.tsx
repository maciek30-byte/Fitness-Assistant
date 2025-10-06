import { isGoalReached, USER_DATA_MOCK, weightProgress } from "../../mocks/ConfigMock";

import { UserInfo } from "./components/UserInfo";
import { StatsSection } from "./components/StatsSection";


export const Header = () => {
  const { name, currentWeight, weightGoal, fitnessLevel } = USER_DATA_MOCK;

  return (
    <header className="flex items-center justify-between w-full">
      <StatsSection currentWeight={ currentWeight } weightGoal={ weightGoal } fitnessLevel={ fitnessLevel } weightProgress={ weightProgress } isGoalReached={ isGoalReached } />
      <UserInfo name={ name } />
    </header>
  );
};

