import React, { useCallback, useEffect } from 'react';
import {
  Modal as RNModal,
  View,
  Text,
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';
import { Icon } from './Icon';

type ModalSize = 'sm' | 'md' | 'lg' | 'full';

interface AppModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: ModalSize;
}

const getSizeStyles = (theme: Theme, size: ModalSize): ViewStyle => {
  const maxWidth =
    theme.spacing.xxxxl * 8;
  switch (size) {
    case 'sm':
      return { width: Math.min(320, maxWidth), maxHeight: '40%' as unknown as number };
    case 'md':
      return { width: Math.min(480, maxWidth), maxHeight: '60%' as unknown as number };
    case 'lg':
      return { width: Math.min(640, maxWidth), maxHeight: '80%' as unknown as number };
    case 'full':
      return {
        width: '100%' as unknown as number,
        height: '90%' as unknown as number,
      };
  }
};

export const AppModal: React.FC<AppModalProps> = ({
  visible,
  onClose,
  title,
  children,
  size = 'md' as ModalSize,
}) => {
  const styles = useThemedStyles((theme: Theme) => {
    const sizeStyles = getSizeStyles(theme, size);

    return StyleSheet.create({
      backdrop: {
        flex: 1,
        backgroundColor: theme.colors.overlay,
        justifyContent: 'center' as const,
        alignItems: 'center' as const,
      } as ViewStyle,
      modalContainer: {
        ...sizeStyles,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.xl,
        overflow: 'hidden' as const,
        maxHeight: typeof sizeStyles.maxHeight === 'number' ? sizeStyles.maxHeight : undefined,
        alignSelf: 'center' as const,
      } as ViewStyle,
      header: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        justifyContent: 'space-between' as const,
        paddingHorizontal: theme.spacing.lg,
        paddingTop: theme.spacing.lg,
        paddingBottom: theme.spacing.md,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: theme.colors.borderLight,
      } as ViewStyle,
      title: {
        fontSize: theme.fontSize.xl,
        fontWeight: theme.fontWeight.semibold as TextStyle['fontWeight'],
        color: theme.colors.text,
        flex: 1,
      } as TextStyle,
      closeButton: {
        padding: theme.spacing.xs,
        borderRadius: theme.borderRadius.md,
        marginLeft: theme.spacing.sm,
      } as ViewStyle,
      content: {
        padding: theme.spacing.lg,
        flex: 1,
      } as ViewStyle,
    });
  });

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  return (
    <RNModal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
      accessibilityViewIsModal
    >
      <Pressable style={styles.backdrop} onPress={handleClose}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalContainer}
        >
          <Pressable onPress={() => {}}>
            {title && (
              <View style={styles.header}>
                <Text style={styles.title} numberOfLines={1}>
                  {title}
                </Text>
                <Pressable
                  onPress={handleClose}
                  style={styles.closeButton}
                  accessibilityLabel="Close modal"
                  accessibilityRole="button"
                >
                  <Icon name="close" size={20} color="#94A3B8" />
                </Pressable>
              </View>
            )}
            <View style={styles.content}>{children}</View>
          </Pressable>
        </KeyboardAvoidingView>
      </Pressable>
    </RNModal>
  );
};
