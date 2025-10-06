  export const USER_DATA_MOCK = {
    name: 'John Doe',
    currentWeight: 75.5,
    weightGoal: 70.0,
    fitnessLevel: 'Intermediate'
  };

  export const weightProgress = ((USER_DATA_MOCK.currentWeight - USER_DATA_MOCK.weightGoal) / USER_DATA_MOCK.currentWeight) * 100;
  export const isGoalReached = USER_DATA_MOCK.currentWeight <= USER_DATA_MOCK.weightGoal;