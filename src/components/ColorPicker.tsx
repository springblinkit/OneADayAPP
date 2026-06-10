import { Pressable, StyleSheet, View } from 'react-native';
import * as Haptics from 'expo-haptics';

import {
  GOAL_COLORS,
  GOAL_COLOR_ORDER,
  type GoalColorKey,
} from '@/theme/colors';

type Props = {
  value: GoalColorKey | null;
  onChange: (color: GoalColorKey) => void;
  size?: number;
};

export function ColorPicker({ value, onChange, size = 40 }: Props) {
  return (
    <View style={styles.row}>
      {GOAL_COLOR_ORDER.map((key) => {
        const selected = value === key;
        return (
          <Pressable
            key={key}
            hitSlop={8}
            onPress={() => {
              Haptics.selectionAsync().catch(() => {});
              onChange(key);
            }}
            style={({ pressed }) => [
              styles.swatch,
              {
                width: size,
                height: size,
                borderRadius: size / 4,
                backgroundColor: GOAL_COLORS[key],
                opacity: pressed ? 0.85 : 1,
                transform: [{ scale: selected ? 1.06 : 1 }],
              },
              selected && styles.selected,
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
  },
  swatch: {
    borderWidth: 0,
  },
  selected: {
    borderWidth: 2,
    borderColor: '#0A0A0A',
  },
});
