import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { palette } from '@/theme/colors';
import { typography } from '@/theme/typography';

export default function NotFound() {
  return (
    <>
      <Stack.Screen options={{ title: 'Not found' }} />
      <View style={styles.container}>
        <Text style={typography.title}>404</Text>
        <Text style={[typography.body, { color: palette.textMuted }]}>
          This page doesn't exist.
        </Text>
        <Link href="/" style={styles.link}>
          <Text style={typography.button}>Go home</Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.background,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  link: { marginTop: 12 },
});
