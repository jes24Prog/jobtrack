import React, { useCallback } from 'react';
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';
import { Icon } from './Icon';
import { AppButton } from './Button';

type DialogVariant = 'danger' | 'warning' | 'info';

interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  variant?: DialogVariant;
}

const getVariantConfig = (
  theme: Theme,
  variant: DialogVariant,
): { color: string; icon: string } => {
  switch (variant) {
    case 'danger':
      return { color: theme.colors.error, icon: 'alert-circle' };
    case 'warning':
      return { color: theme.colors.warning, icon: 'alert' };
    case 'info':
      return { color: theme.colors.info, icon: 'information' };
  }
};

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  visible,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  variant = 'info' as DialogVariant,
}) => {
  const styles = useThemedStyles((theme: Theme) => {
    const config = getVariantConfig(theme, variant);

    return StyleSheet.create({
      backdrop: {
        flex: 1,
        backgroundColor: theme.colors.overlay,
        justifyContent: 'center' as const,
        alignItems: 'center' as const,
        padding: theme.spacing.xxl,
      } as ViewStyle,
      dialog: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.xl,
        padding: theme.spacing.xxl,
        width: '100%' as unknown as number,
        maxWidth: 360,
        ...theme.shadows.high,
      } as ViewStyle,
      iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: config.color + '15',
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        alignSelf: 'center' as const,
        marginBottom: theme.spacing.lg,
      } as ViewStyle,
      title: {
        fontSize: theme.fontSize.xl,
        fontWeight: theme.fontWeight.semibold as TextStyle['fontWeight'],
        color: theme.colors.text,
        textAlign: 'center' as const,
        marginBottom: theme.spacing.sm,
      } as TextStyle,
      message: {
        fontSize: theme.fontSize.md,
        color: theme.colors.textSecondary,
        textAlign: 'center' as const,
        lineHeight: 22,
        marginBottom: theme.spacing.xxl,
      } as TextStyle,
      buttonRow: {
        flexDirection: 'row' as const,
        gap: theme.spacing.sm,
      } as ViewStyle,
      buttonWrapper: {
        flex: 1,
      } as ViewStyle,
    });
  });

  const config = getVariantConfig({} as Theme, variant);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
      accessibilityViewIsModal
    >
      <View style={styles.backdrop}>
        <View style={styles.dialog}>
          <View style={styles.iconContainer}>
            <Icon name={config.icon} size={28} color={config.color} />
          </View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.buttonRow}>
            <View style={styles.buttonWrapper}>
              <AppButton
                title={cancelText}
                onPress={onCancel}
                variant="secondary"
                size="md"
                fullWidth
              />
            </View>
            <View style={styles.buttonWrapper}>
              <AppButton
                title={confirmText}
                onPress={onConfirm}
                variant={variant === 'danger' ? 'danger' : 'primary'}
                size="md"
                fullWidth
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};
