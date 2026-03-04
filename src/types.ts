export interface PetStats {
  healthScore: number;
  activityScore: number;
  sleepScore: number;
  scratchingFrequency: number; // percentage vs baseline
  restlessness: number;
}

export interface SleepData {
  time: string;
  stage: 'Deep' | 'Light' | 'REM' | 'Awake';
  value: number;
}

export interface ActivityData {
  time: string;
  intensity: number;
}

export interface Alert {
  id: string;
  type: 'behavioral' | 'activity' | 'sleep';
  title: string;
  message: string;
  timestamp: string;
  severity: 'low' | 'medium' | 'high';
}
