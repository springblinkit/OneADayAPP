import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ColorPicker } from '@/components/ColorPicker';
import { ConfirmModal } from '@/components/ConfirmModal';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useAppStore } from '@/store/useAppStore';
import { palette, type GoalColorKey } from '@/theme/colors';
import { typography } from '@/theme/typography';

export default function EditGoalScreen() {
  const router = useRouter();
  const goal = useAppStore((s) => s.goal);
  const updateGoal = useAppStore((s) => s.updateGoal);
  const resetAll = useAppStore((s) => s.resetAll);

  const [text, setText] = useState(goal?.text ?? '');
  const [color, setColor] = useState<GoalColorKey | null>(goal?.color ?? null);
  const [resetVisible, setResetVisible] = useState(false);

  if (!goal) return null;

  const canSave = text.trim().length > 0 && color !== null;
  const hasChanges =
    canSave && (text.trim() !== goal.text || color !== goal.color);

  const handleSave = () => {
    if (!hasChanges || !color) return;
    updateGoal(text, color);
    router.back();
  };

  const handleReset = () => {
    setResetVisible(false);
    resetAll();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Pressable
          hitSlop={12}
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.closeBtn,
            { opacity: pressed ? 0.5 : 1 },
          ]}
        >
          <Ionicons name="close" size={24} color={palette.text} />
        </Pressable>
        <Text style={typography.bodyLarge}>Edit goal</Text>
        <View style={styles.closeBtn} />
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.body}>
          <View style={styles.field}>
            <Text style={styles.label}>To do</Text>
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="Enter one simple goal"
              placeholderTextColor={palette.placeholder}
              style={styles.input}
              maxLength={40}
              returnKeyType="done"
            />
            <View style={styles.underline} />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Color</Text>
            <ColorPicker value={color} onChange={setColor} />
          </View>
        </View>

        <View style={styles.footer}>
          <Pressable
            onPress={() => setResetVisible(true)}
            style={({ pressed }) => [
              styles.resetBtn,
              { opacity: pressed ? 0.6 : 1 },
            ]}
          >
            <Text style={styles.resetText}>Reset All Progress</Text>
          </Pressable>

          <PrimaryButton
            label="Save"
            onPress={handleSave}
            disabled={!hasChanges}
          />
        </View>
      </KeyboardAvoidingView>

      <ConfirmModal
        visible={resetVisible}
        title="All progress will be"
        message="Are you sure you want to continue?"
        confirmLabel="Confirm"
        cancelLabel="Cancel"
        onCancel={() => setResetVisible(false)}
        onConfirm={handleReset}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.background },
  flex: { flex: 1, justifyContent: 'space-between' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    paddingHorizontal: 24,
    paddingTop: 24,
    gap: 32,
  },
  field: { gap: 12 },
  label: { ...typography.label },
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
    gap: 16,
  },
  resetBtn: {
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: palette.border,
  },
  resetText: {
    ...typography.button,
    color: '#E03A2A',
  },
});
