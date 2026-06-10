import { StyleSheet, Text, View } from 'react-native';

import { palette } from '@/theme/colors';

export function AdSlot({ height = 56 }: { height?: number }) {
  return (
    <View style={[styles.slot, { height }]}>
      <Text style={styles.label}>AD</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  slot: {
    marginHorizontal: 24,
    backgroundColor: palette.adSlot,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: '#9A9A9A',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
});
