
export type DailyActivity = {
  id: string;
  userId: string;
  date: string;
  steps: number;
  distanceMeters: number;
  caloriesBurned: number;
  dailyGoalAchieved: boolean;
};

export type DailyGoal = {
  id: string;
  userId: string;
  date: string;
  stepGoal: number;
};

export type UserProfile = {
    id: string;
    userName: string;
    email: string;
    weightKg: number;
    strideLengthCm: number;
}
