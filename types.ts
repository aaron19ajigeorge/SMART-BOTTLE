export type ScreenType = 'home' | 'steps' | 'achievements';

export interface Achievement {
  id: string;
  title: string;
  desc: string;
  unlocked: boolean;
  icon: string;
}

export interface WeeklyStepData {
  day: string;
  steps: number;
}

export interface AppState {
  waterIntake: number;
  dailyGoal: number;
  steps: number;
  musicPlaying: boolean;
  activeScreen: ScreenType;
}