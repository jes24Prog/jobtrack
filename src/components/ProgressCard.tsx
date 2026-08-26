import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';
import { AppCard } from './Card';

interface ProgressCardProps {
  title: string;
  current: number;
  target: number;
  color?: string;
  style?: ViewStyle;
}

export const ProgressCard: React.FC<ProgressCardProps> = ({
  title,
  current,
  target,
  color,
  style,
}) => {
  const progress = target > 0 ? Math.min((current / target) * 100, 100) : 0;
  const accentColor = color ?? '#4F46E5';

  const styles = useThemedStyles((theme: Theme) => {
    return StyleSheet.create({
      cardContent: {
        gap: theme.spacing.md,
      } as ViewStyle,
      header: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        justifyContent: 'space-between' as const,
      } as ViewStyle,
      title: {
        fontSize: theme.fontSize.md,
        fontWeight: theme.fontWeight.semibold as TextStyle['fontWeight'],
        color: theme.colors.text,
      } as TextStyle,
      fraction: {
        fontSize: theme.fontSize.sm,
        fontWeight: theme.fontWeight.medium as TextStyle['fontWeight'],
        color: theme.colors.textSecondary,
      } as TextStyle,
      progressContainer: {
        height: 8,
        backgroundColor: theme.colors.borderLight,
        borderRadius: theme.borderRadius.full,
        overflow: 'hidden' as const,
      } as ViewStyle,
      progressBar: {
        height: '100%' as unknown as number,
        borderRadius: theme.borderRadius.full,
        minWidth: progress > 0 ? 8 : 0,
      } as ViewStyle,
      percentage: {
        fontSize: theme.fontSize.xs,
        fontWeight: theme.fontWeight.semibold as TextStyle['fontWeight'],
        color: theme.colors.textSecondary,
        textAlign: 'right' as const,
      } as TextStyle,
    });
  });

  return (
    <AppCard variant="elevated" padding={16} style={style}>
      <View style={styles.cardContent}>
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.fraction}>
            {current} / {target}
          </Text>
        </View>
        <View style={styles.progressContainer}>
          <View
            style={[
              styles.progressBar,
              {
                width: `${progress}%` as unknown as number,
                backgroundColor: accentColor,
              },
            ]}
          />
        </View>
        <Text style={styles.percentage}>{Math.round(progress)}%</Text>
      </View>
    </AppCard>
  );
};
