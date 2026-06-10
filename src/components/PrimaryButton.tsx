import { Pressable, StyleSheet, Text } from 'react-native';

import { palette } from '@/theme/colors';
import { typography } from '@/theme/typography';

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
};

export function PrimaryButton({ label, onPress, disabled = false }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: disabled
            ? palette.buttonDisabled
            : palette.buttonPrimary,
          opacity: pressed && !disabled ? 0.85 : 1,
        },
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...typography.button,
    color: palette.buttonText,
  },
});
