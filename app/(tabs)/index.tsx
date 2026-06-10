import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AdSlot } from '@/components/AdSlot';
import { DoneCircle } from '@/components/DoneCircle';
import { GoalHeader } from '@/components/GoalHeader';
import { formatDisplayDate, todayString } from '@/lib/date';
import { useAppStore } from '@/store/useAppStore';
import { palette } from '@/theme/colors';

export default function HomeScreen() {
  const goal = useAppStore((s) => s.goal);
  const completed = useAppStore((s) => s.completed);
  const toggleToday = useAppStore((s) => s.toggleToday);

  if (!goal) return null;

  const today = todayString();
  const isDone = !!completed[today];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <GoalHeader goal={goal} secondaryText={formatDisplayDate(new Date())} />

      <View style={styles.center}>
        <DoneCircle color={goal.color} done={isDone} onPress={toggleToday} />
      </View>

      <View style={styles.footer}>
        <AdSlot />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.background },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    paddingBottom: 110,
  },
});
