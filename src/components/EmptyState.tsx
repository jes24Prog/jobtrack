import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';
import { Icon } from './Icon';
import { AppButton } from './Button';

interface EmptyStateProps {
  title: string;
  message: string;
  icon?: string;
  actionTitle?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  message,
  icon = 'tray-alert',
  actionTitle,
  onAction,
}) => {
  const styles = useThemedStyles((theme: Theme) => {
    return StyleSheet.create({
      container: {
        flex: 1,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        paddingHorizontal: theme.spacing.xxxl,
        paddingVertical: theme.spacing.xxxxl,
      } as ViewStyle,
      iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: theme.colors.borderLight,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        marginBottom: theme.spacing.xxl,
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
        marginBottom: actionTitle ? theme.spacing.xxl : 0,
      } as TextStyle,
    });
  });

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Icon name={icon} size={36} color="#94A3B8" />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {actionTitle && onAction && (
        <AppButton
          title={actionTitle}
          onPress={onAction}
          variant="primary"
          size="md"
          icon="plus"
        />
      )}
    </View>
  );
};
