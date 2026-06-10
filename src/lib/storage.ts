import AsyncStorage from '@react-native-async-storage/async-storage';

import type { AppState } from '@/types';

const STORAGE_KEY = '@oneaday/state.v1';

const isAppState = (v: unknown): v is AppState => {
  if (!v || typeof v !== 'object') return false;
  const obj = v as Record<string, unknown>;
  const goalOk =
    obj.goal === null ||
    (typeof obj.goal === 'object' &&
      obj.goal !== null &&
      typeof (obj.goal as Record<string, unknown>).text === 'string' &&
      typeof (obj.goal as Record<string, unknown>).color === 'string' &&
      typeof (obj.goal as Record<string, unknown>).createdAt === 'string');
  const completedOk =
    typeof obj.completed === 'object' && obj.completed !== null;
  return goalOk && completedOk;
};

export const loadState = async (): Promise<AppState> => {
  const fallback: AppState = { goal: null, completed: {} };
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return isAppState(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
};

export const saveState = async (state: AppState) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // swallow — local persistence is best-effort
  }
};

export const clearState = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
};
