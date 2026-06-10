import { Platform, TextStyle } from 'react-native';

const fontFamily =
  Platform.select({
    ios: 'System',
    android: 'Roboto',
    default: 'System',
  });

export const typography = {
  fontFamily,
  display: {
    fontFamily,
    fontSize: 96,
    fontWeight: '700' as const,
    letterSpacing: -3,
  } satisfies TextStyle,
  title: {
    fontFamily,
    fontSize: 28,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
  } satisfies TextStyle,
  doneCircle: {
    fontFamily,
    fontSize: 26,
    fontWeight: '600' as const,
    letterSpacing: -0.3,
    color: '#FFFFFF',
  } satisfies TextStyle,
  label: {
    fontFamily,
    fontSize: 13,
    fontWeight: '600' as const,
    color: '#0A0A0A',
  } satisfies TextStyle,
  body: {
    fontFamily,
    fontSize: 16,
    fontWeight: '500' as const,
  } satisfies TextStyle,
  bodyLarge: {
    fontFamily,
    fontSize: 18,
    fontWeight: '600' as const,
  } satisfies TextStyle,
  goalName: {
    fontFamily,
    fontSize: 15,
    fontWeight: '600' as const,
  } satisfies TextStyle,
  dateMuted: {
    fontFamily,
    fontSize: 13,
    fontWeight: '500' as const,
    color: '#8A8A8A',
  } satisfies TextStyle,
  button: {
    fontFamily,
    fontSize: 16,
    fontWeight: '600' as const,
  } satisfies TextStyle,
  calendarDay: {
    fontFamily,
    fontSize: 15,
    fontWeight: '500' as const,
  } satisfies TextStyle,
  calendarDow: {
    fontFamily,
    fontSize: 12,
    fontWeight: '600' as const,
    color: '#8A8A8A',
  } satisfies TextStyle,
  monthHeader: {
    fontFamily,
    fontSize: 16,
    fontWeight: '600' as const,
  } satisfies TextStyle,
  percentHeader: {
    fontFamily,
    fontSize: 64,
    fontWeight: '700' as const,
    letterSpacing: -2,
  } satisfies TextStyle,
};
