import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { GOAL_COLORS, palette } from '@/theme/colors';
import { typography } from '@/theme/typography';
import type { Goal } from '@/types';

type Props = {
  goal: Goal;
  secondaryText: string;
  showGear?: boolean;
};

export function GoalHeader({ goal, secondaryText, showGear = true }: Props) {
  const router = useRouter();
  return (
    <View style={styles.row}>
      <View style={styles.left}>
        <View style={styles.titleRow}>
          <View
            style={[
              styles.dot,
              { backgroundColor: GOAL_COLORS[goal.color] },
            ]}
          />
          <Text style={styles.goalText} numberOfLines={1}>
            {goal.text}
          </Text>
        </View>
        <Text style={styles.dateText}>{secondaryText}</Text>
      </View>
      {showGear ? (
        <Pressable
          hitSlop={12}
          onPress={() => router.push('/edit-goal')}
          style={({ pressed }) => [
            styles.gear,
            { opacity: pressed ? 0.6 : 1 },
          ]}
        >
          <Ionicons name="settings-outline" size={20} color={palette.text} />
        </Pressable>
      ) : (
        <View style={styles.gear} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  left: {
    flex: 1,
    paddingRight: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  goalText: {
    ...typography.goalName,
    color: palette.text,
    flexShrink: 1,
  },
  dateText: {
    ...typography.dateMuted,
    marginTop: 4,
    marginLeft: 16,
  },
  gear: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F2F2F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
