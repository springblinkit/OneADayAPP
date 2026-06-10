import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useEffect } from 'react';

import { GOAL_COLORS, palette, type GoalColorKey } from '@/theme/colors';
import { typography } from '@/theme/typography';

type Props = {
  color: GoalColorKey;
  done: boolean;
  size?: number;
  onPress: () => void;
};

const PRAISES = ['Nice work!', 'Great job!', 'You did it!', 'Well done!'];

const pickPraise = (date: string) => {
  let hash = 0;
  for (let i = 0; i < date.length; i++) hash = (hash * 31 + date.charCodeAt(i)) >>> 0;
  return PRAISES[hash % PRAISES.length];
};

export function DoneCircle({ color, done, size = 280, onPress }: Props) {
  const scale = useSharedValue(1);
  const bgProgress = useSharedValue(done ? 1 : 0);

  useEffect(() => {
    bgProgress.value = withTiming(done ? 1 : 0, { duration: 250 });
  }, [done, bgProgress]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    Haptics.impactAsync(
      done ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium,
    ).catch(() => {});
    scale.value = withSpring(0.94, { damping: 12, stiffness: 220 }, () => {
      scale.value = withSpring(1, { damping: 10, stiffness: 200 });
    });
    onPress();
  };

  const todayKey = new Date().toISOString().slice(0, 10);
  const label = done ? pickPraise(todayKey) : 'Done!';
  const bg = done ? GOAL_COLORS[color] : palette.doneIdle;

  return (
    <View style={styles.container}>
      <Animated.View style={animatedStyle}>
        <Pressable onPress={handlePress}>
          <View
            style={[
              styles.circle,
              {
                width: size,
                height: size,
                borderRadius: size / 2,
                backgroundColor: bg,
              },
            ]}
          >
            <Text style={typography.doneCircle}>{label}</Text>
          </View>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
