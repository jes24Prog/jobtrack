import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { useTheme, Theme } from '@theme/ThemeContext';
import { Icon } from './Icon';

type Priority = 'low' | 'medium' | 'high' | 'urgent';

interface PriorityBadgeProps {
  priority: Priority;
}

const hexToRgba = (hex: string, alpha: number): string => {
  const hexClean = hex.replace('#', '');
  const r = parseInt(hexClean.substring(0, 2), 16);
  const g = parseInt(hexClean.substring(2, 4), 16);
  const b = parseInt(hexClean.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const getPriorityIcon = (priority: Priority): string => {
  switch (priority) {
    case 'low':
      return 'arrow-down';
    case 'medium':
      return 'minus';
    case 'high':
      return 'arrow-up';
    case 'urgent':
      return 'alert';
  }
};

const getPriorityLabel = (priority: Priority): string => {
  switch (priority) {
    case 'low':
      return 'Low';
    case 'medium':
      return 'Medium';
    case 'high':
      return 'High';
    case 'urgent':
      return 'Urgent';
  }
};

const getPriorityConfig = (
  theme: Theme,
  priority: Priority,
): { color: string; bold: boolean } => {
  switch (priority) {
    case 'low':
      return { color: theme.colors.info, bold: false };
    case 'medium':
      return { color: theme.colors.warning, bold: false };
    case 'high':
      return { color: theme.colors.error, bold: false };
    case 'urgent':
      return { color: theme.colors.error, bold: true };
  }
};

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority }) => {
  const { theme } = useTheme();
  const config = getPriorityConfig(theme, priority);
  const iconName = getPriorityIcon(priority);
  const label = getPriorityLabel(priority);

  const styles = useThemedStyles((t: Theme) => {
    const c = getPriorityConfig(t, priority);

    return StyleSheet.create({
      container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: hexToRgba(c.color, 0.15),
        paddingHorizontal: t.spacing.sm,
        paddingVertical: 2,
        borderRadius: t.borderRadius.full,
        borderWidth: 1,
        borderColor: hexToRgba(c.color, 0.3),
      },
      text: {
        fontSize: t.fontSize.xs,
        fontWeight: (c.bold
          ? t.fontWeight.bold
          : t.fontWeight.semibold) as TextStyle['fontWeight'],
        color: c.color,
        marginLeft: t.spacing.xs,
      },
    });
  });

  return (
    <View
      style={styles.container}
      accessibilityLabel={`Priority: ${priority}`}
      accessibilityRole="text"
    >
      <Icon name={iconName} size={12} color={config.color} />
      <Text style={styles.text}>{label}</Text>
    </View>
  );
};
