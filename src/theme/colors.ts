export type GoalColorKey = 'orange' | 'yellow' | 'green' | 'blue' | 'purple';

export const GOAL_COLORS: Record<GoalColorKey, string> = {
  orange: '#F26B1F',
  yellow: '#F4C744',
  green: '#3DBE5B',
  blue: '#1F3FE0',
  purple: '#3D1FA8',
};

export const GOAL_COLOR_ORDER: GoalColorKey[] = [
  'orange',
  'yellow',
  'green',
  'blue',
  'purple',
];

export const palette = {
  background: '#FFFFFF',
  text: '#0A0A0A',
  textMuted: '#8A8A8A',
  textSubtle: '#B5B5B5',
  surface: '#FFFFFF',
  border: '#E5E5E5',
  divider: '#EFEFEF',
  inputUnderline: '#0A0A0A',
  placeholder: '#C7C7C7',
  buttonDisabled: '#C7C7C7',
  buttonText: '#FFFFFF',
  buttonPrimary: '#0A0A0A',
  dock: '#0A0A0A',
  dockText: '#FFFFFF',
  dockPill: '#FFFFFF',
  dockPillText: '#0A0A0A',
  doneIdle: '#0A0A0A',
  adSlot: '#EDEDED',
  modalScrim: 'rgba(0,0,0,0.4)',
  modalSurface: '#FFFFFF',
  cancelButton: '#EDEDED',
};
