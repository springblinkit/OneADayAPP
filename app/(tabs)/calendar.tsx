import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { GoalHeader } from '@/components/GoalHeader';
import {
  formatStartDate,
  fromDateString,
  monthLabel,
} from '@/lib/date';
import { useAppStore } from '@/store/useAppStore';
import { palette } from '@/theme/colors';
import { typography } from '@/theme/typography';
import { MonthCalendar } from '@/components/MonthCalendar';

const daysInMonth = (year: number, month: number) =>
  new Date(year, month + 1, 0).getDate();

export default function CalendarScreen() {
  const goal = useAppStore((s) => s.goal);
  const completed = useAppStore((s) => s.completed);
  const today = new Date();
  const [cursor, setCursor] = useState({
    year: today.getFullYear(),
    month: today.getMonth(),
  });

  const monthStats = useMemo(() => {
    const total = daysInMonth(cursor.year, cursor.month);
    const isCurrentMonth =
      cursor.year === today.getFullYear() && cursor.month === today.getMonth();
    const passed = isCurrentMonth ? today.getDate() : total;
    let doneInMonth = 0;
    for (let d = 1; d <= passed; d++) {
      const dateString = `${cursor.year}-${String(cursor.month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      if (completed[dateString]) doneInMonth += 1;
    }
    const percent = passed === 0 ? 0 : Math.round((doneInMonth / passed) * 100);
    return { total, passed, percent };
  }, [cursor, completed, today]);

  const stepMonth = (delta: number) => {
    setCursor((c) => {
      const date = new Date(c.year, c.month + delta, 1);
      return { year: date.getFullYear(), month: date.getMonth() };
    });
  };

  if (!goal) return null;

  const startedDate = fromDateString(goal.createdAt);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <GoalHeader
        goal={goal}
        secondaryText={`${formatStartDate(startedDate)}~`}
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerBlock}>
          <View style={styles.monthRow}>
            <Pressable
              hitSlop={12}
              onPress={() => stepMonth(-1)}
              style={({ pressed }) => [styles.navBtn, pressed && { opacity: 0.4 }]}
            >
              <Ionicons name="chevron-back" size={20} color={palette.text} />
            </Pressable>
            <Text style={typography.monthHeader}>
              {monthLabel(cursor.year, cursor.month)}{' '}
              <Text style={styles.monthFraction}>
                {monthStats.passed}/{monthStats.total}
              </Text>
            </Text>
            <Pressable
              hitSlop={12}
              onPress={() => stepMonth(1)}
              style={({ pressed }) => [styles.navBtn, pressed && { opacity: 0.4 }]}
            >
              <Ionicons name="chevron-forward" size={20} color={palette.text} />
            </Pressable>
          </View>
          <Text style={styles.percent}>{monthStats.percent}%</Text>
        </View>

        <MonthCalendar
          year={cursor.year}
          month={cursor.month}
          completed={completed}
          color={goal.color}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.background },
  scroll: {
    paddingTop: 8,
    paddingBottom: 140,
  },
  headerBlock: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 12,
  },
  monthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthFraction: {
    ...typography.body,
    color: palette.textMuted,
  },
  percent: {
    ...typography.percentHeader,
    marginTop: 6,
  },
});
