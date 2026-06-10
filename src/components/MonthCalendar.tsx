import { StyleSheet, Text, View } from 'react-native';

import { buildMonthGrid } from '@/lib/date';
import { GOAL_COLORS, palette, type GoalColorKey } from '@/theme/colors';
import { typography } from '@/theme/typography';
import type { CompletionMap } from '@/types';

type Props = {
  year: number;
  month: number;
  completed: CompletionMap;
  color: GoalColorKey;
};

const DOW = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function MonthCalendar({ year, month, completed, color }: Props) {
  const cells = buildMonthGrid(year, month);
  const today = new Date();
  const sameYear = today.getFullYear() === year;
  const sameMonth = today.getMonth() === month;
  const todayDate = today.getDate();
  const accent = GOAL_COLORS[color];

  return (
    <View style={styles.wrap}>
      <View style={styles.dowRow}>
        {DOW.map((d, i) => (
          <View key={`${d}-${i}`} style={styles.cell}>
            <Text style={typography.calendarDow}>{d}</Text>
          </View>
        ))}
      </View>

      <View style={styles.grid}>
        {cells.map((cell, idx) => {
          if (!cell.inMonth) {
            return <View key={`empty-${idx}`} style={styles.cell} />;
          }
          const isToday = sameYear && sameMonth && cell.day === todayDate;
          const isDone = cell.dateString ? !!completed[cell.dateString] : false;
          return (
            <View key={`d-${cell.day}`} style={styles.cell}>
              <View
                style={[
                  styles.dayPill,
                  isDone && { backgroundColor: accent },
                  !isDone && isToday && styles.todayRing,
                ]}
              >
                <Text
                  style={[
                    typography.calendarDay,
                    isDone && styles.dayDone,
                    !isDone && isToday && styles.dayToday,
                  ]}
                >
                  {cell.day}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 16,
  },
  dowRow: {
    flexDirection: 'row',
    paddingVertical: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayPill: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayDone: {
    color: palette.buttonText,
  },
  todayRing: {
    borderWidth: 1.5,
    borderColor: palette.text,
  },
  dayToday: {
    fontWeight: '700',
  },
});
