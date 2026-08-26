import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';

type BadgeSize = 'sm' | 'md';

interface StatusBadgeProps {
  status: string;
  color: string;
  size?: BadgeSize;
}

const getContrastTextColor = (hexColor: string): string => {
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? '#0F172A' : '#FFFFFF';
};

const hexToRgba = (hex: string, alpha: number): string => {
  const hexClean = hex.replace('#', '');
  const r = parseInt(hexClean.substring(0, 2), 16);
  const g = parseInt(hexClean.substring(2, 4), 16);
  const b = parseInt(hexClean.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  color,
  size = 'sm',
}) => {
  const styles = useThemedStyles((theme: Theme) => {
    const bgColor = hexToRgba(color, 0.15);
    const textColor = getContrastTextColor(color);
    const isSmall = size === 'sm';

    return StyleSheet.create({
      container: {
        backgroundColor: bgColor,
        paddingHorizontal: isSmall ? theme.spacing.sm : theme.spacing.md,
        paddingVertical: isSmall ? 2 : theme.spacing.xs,
        borderRadius: theme.borderRadius.full,
        alignSelf: 'flex-start' as const,
        borderWidth: 1,
        borderColor: hexToRgba(color, 0.3),
      } as ViewStyle,
      text: {
        fontSize: isSmall ? theme.fontSize.xs : theme.fontSize.sm,
        fontWeight: theme.fontWeight.semibold as TextStyle['fontWeight'],
        color: textColor,
        textAlign: 'center' as const,
      } as TextStyle,
    });
  });

  return (
    <View
      style={styles.container}
      accessibilityLabel={`Status: ${status}`}
      accessibilityRole="text"
    >
      <Text style={styles.text}>{status}</Text>
    </View>
  );
};
