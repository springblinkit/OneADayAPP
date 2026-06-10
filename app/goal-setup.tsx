import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ColorPicker } from '@/components/ColorPicker';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ToolIllustration } from '@/components/ToolIllustration';
import { useAppStore } from '@/store/useAppStore';
import { palette, type GoalColorKey } from '@/theme/colors';
import { typography } from '@/theme/typography';

export default function GoalSetupScreen() {
  const router = useRouter();
  const startGoal = useAppStore((s) => s.startGoal);
  const [text, setText] = useState('');
  const [color, setColor] = useState<GoalColorKey | null>(null);

  const canStart = text.trim().length > 0 && color !== null;

  const handleStart = () => {
    if (!canStart || !color) return;
    startGoal(text, color);
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.illustration}>
          <ToolIllustration />
        </View>

        <View style={styles.body}>
          <View style={styles.field}>
            <Text style={styles.label}>To do</Text>
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="Enter one simple goal"
              placeholderTextColor={palette.placeholder}
              style={styles.input}
              returnKeyType="done"
              maxLength={40}
            />
            <View style={styles.underline} />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Color</Text>
            <ColorPicker value={color} onChange={setColor} />
          </View>
        </View>

        <View style={styles.footer}>
          <PrimaryButton
            label="Start"
            onPress={handleStart}
            disabled={!canStart}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.background },
  flex: { flex: 1 },
  illustration: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40,
  },
  body: {
    paddingHorizontal: 24,
    gap: 32,
  },
  field: {
    gap: 12,
  },
  label: {
    ...typography.label,
  },
  input: {
    ...typography.body,
    color: palette.text,
    paddingVertical: 6,
  },
  underline: {
    height: StyleSheet.hairlineWidth * 2,
    backgroundColor: palette.inputUnderline,
  },
  footer: {
    padding: 24,
    paddingBottom: 32,
  },
});
