import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { palette } from '@/theme/colors';
import { typography } from '@/theme/typography';

type Props = {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export function ConfirmModal({
  visible,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = true,
  onCancel,
  onConfirm,
}: Props) {
  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onCancel}
    >
      <View style={styles.scrim}>
        <View style={styles.card}>
          <Text style={styles.title}>
            <Text>{title} </Text>
            {destructive ? <Text style={styles.danger}>reset.</Text> : null}
          </Text>
          <Text style={styles.message}>{message}</Text>

          <View style={styles.buttons}>
            <Pressable
              onPress={onCancel}
              style={({ pressed }) => [
                styles.btn,
                styles.cancel,
                { opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Text style={[styles.btnText, styles.cancelText]}>
                {cancelLabel}
              </Text>
            </Pressable>
            <Pressable
              onPress={onConfirm}
              style={({ pressed }) => [
                styles.btn,
                styles.confirm,
                { opacity: pressed ? 0.85 : 1 },
              ]}
            >
              <Text style={[styles.btnText, styles.confirmText]}>
                {confirmLabel}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    backgroundColor: palette.modalScrim,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: palette.modalSurface,
    borderRadius: 18,
    padding: 22,
    width: '100%',
    maxWidth: 320,
    gap: 8,
  },
  title: {
    ...typography.bodyLarge,
    textAlign: 'center',
  },
  danger: {
    color: '#E03A2A',
  },
  message: {
    ...typography.body,
    textAlign: 'center',
    color: palette.textMuted,
    marginBottom: 8,
  },
  buttons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  btn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    ...typography.button,
  },
  cancel: {
    backgroundColor: palette.cancelButton,
  },
  cancelText: {
    color: palette.text,
  },
  confirm: {
    backgroundColor: palette.buttonPrimary,
  },
  confirmText: {
    color: palette.buttonText,
  },
});
