import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';

interface DividerProps {
  style?: ViewStyle;
  variant?: 'horizontal' | 'vertical';
}

export const Divider: React.FC<DividerProps> = ({
  style,
  variant = 'horizontal',
}) => {
  const styles = useThemedStyles((theme: Theme) => {
    return StyleSheet.create({
      horizontal: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: theme.colors.borderLight,
        width: '100%' as const,
      } as ViewStyle,
      vertical: {
        width: StyleSheet.hairlineWidth,
        backgroundColor: theme.colors.borderLight,
        height: '100%' as const,
      } as ViewStyle,
    });
  });

  return (
    <View
      style={[
        variant === 'horizontal' ? styles.horizontal : styles.vertical,
        style,
      ]}
      accessibilityRole="separator"
    />
  );
};
