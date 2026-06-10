import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { palette } from '@/theme/colors';
import { typography } from '@/theme/typography';

const TAB_META: Record<string, { label: string; icon: string }> = {
  index: { label: 'Home', icon: '•' },
  calendar: { label: 'Calendar', icon: '#' },
};

export function DockTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.wrapper,
        { paddingBottom: Math.max(insets.bottom, 12) },
      ]}
      pointerEvents="box-none"
    >
      <View style={styles.dock}>
        {state.routes.map((route, index) => {
          const meta = TAB_META[route.name];
          if (!meta) return null;
          const focused = state.index === index;
          return (
            <Pressable
              key={route.key}
              onPress={() => {
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });
                if (!focused && !event.defaultPrevented) {
                  navigation.navigate(route.name);
                }
              }}
              style={[styles.tab, focused && styles.tabActive]}
            >
              <Text
                style={[styles.icon, focused && styles.iconActive]}
              >
                {meta.icon}
              </Text>
              <Text
                style={[styles.label, focused && styles.labelActive]}
              >
                {meta.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  dock: {
    flexDirection: 'row',
    backgroundColor: palette.dock,
    borderRadius: 40,
    paddingHorizontal: 6,
    paddingVertical: 6,
    gap: 4,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 36,
  },
  tabActive: {
    backgroundColor: palette.dockPill,
  },
  icon: {
    ...typography.label,
    color: palette.dockText,
    fontSize: 14,
  },
  iconActive: {
    color: palette.dockPillText,
  },
  label: {
    ...typography.label,
    color: palette.dockText,
  },
  labelActive: {
    color: palette.dockPillText,
  },
});
