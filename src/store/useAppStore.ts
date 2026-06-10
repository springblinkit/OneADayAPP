import { create } from 'zustand';

import { todayString } from '@/lib/date';
import { loadState, saveState } from '@/lib/storage';
import type { GoalColorKey } from '@/theme/colors';
import type { AppState, DateString, Goal } from '@/types';

type Store = AppState & {
  hydrated: boolean;
  hydrate: () => Promise<void>;
  startGoal: (text: string, color: GoalColorKey) => void;
  updateGoal: (text: string, color: GoalColorKey) => void;
  toggleToday: () => void;
  toggleDate: (date: DateString) => void;
  resetProgress: () => void;
  resetAll: () => void;
};

const persist = (state: AppState) => {
  void saveState(state);
};

export const useAppStore = create<Store>((set, get) => ({
  goal: null,
  completed: {},
  hydrated: false,

  hydrate: async () => {
    const loaded = await loadState();
    set({ ...loaded, hydrated: true });
  },

  startGoal: (text, color) => {
    const goal: Goal = {
      text: text.trim(),
      color,
      createdAt: todayString(),
    };
    const next: AppState = { goal, completed: {} };
    set(next);
    persist(next);
  },

  updateGoal: (text, color) => {
    const current = get().goal;
    if (!current) return;
    const next: AppState = {
      goal: { ...current, text: text.trim(), color },
      completed: get().completed,
    };
    set({ goal: next.goal });
    persist(next);
  },

  toggleToday: () => {
    get().toggleDate(todayString());
  },

  toggleDate: (date) => {
    const completed = { ...get().completed };
    if (completed[date]) {
      delete completed[date];
    } else {
      completed[date] = true;
    }
    set({ completed });
    persist({ goal: get().goal, completed });
  },

  resetProgress: () => {
    set({ completed: {} });
    persist({ goal: get().goal, completed: {} });
  },

  resetAll: () => {
    const next: AppState = { goal: null, completed: {} };
    set(next);
    persist(next);
  },
}));
