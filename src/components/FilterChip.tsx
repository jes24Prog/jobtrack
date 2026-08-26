import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';

interface FilterChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  color?: string;
}

const hexToRgba = (hex: string, alpha: number): string => {
  const hexClean = hex.replace('#', '');
  const r = parseInt(hexClean.substring(0, 2), 16);
  const g = parseInt(hexClean.substring(2, 4), 16);
  const b = parseInt(hexClean.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export const FilterChip: React.FC<FilterChipProps> = ({
  label,
  selected,
  onPress,
  color,
}) => {
  const styles = useThemedStyles((theme: Theme) => {
    const chipColor = color ?? theme.colors.primary;

    return StyleSheet.create({
      container: {
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.xs + 2,
        borderRadius: theme.borderRadius.full,
        borderWidth: 1.5,
        borderColor: selected ? chipColor : theme.colors.border,
        backgroundColor: selected ? hexToRgba(chipColor, 0.15) : 'transparent',
        marginRight: theme.spacing.sm,
        marginBottom: theme.spacing.sm,
      } as ViewStyle,
      text: {
        fontSize: theme.fontSize.sm,
        fontWeight: theme.fontWeight.medium as TextStyle['fontWeight'],
        color: selected ? chipColor : theme.colors.textSecondary,
      } as TextStyle,
    });
  });

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && { opacity: 0.8 },
      ]}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={`Filter: ${label}`}
    >
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
};
