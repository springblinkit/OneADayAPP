import type { GoalColorKey } from '@/theme/colors';

export type DateString = string;

export type Goal = {
  text: string;
  color: GoalColorKey;
  createdAt: DateString;
};

export type CompletionMap = Record<DateString, true>;

export type AppState = {
  goal: Goal | null;
  completed: CompletionMap;
};
