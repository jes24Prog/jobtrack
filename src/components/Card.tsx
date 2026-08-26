import React from 'react';
import { View, Pressable, ViewStyle, StyleSheet } from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';

type CardVariant = 'elevated' | 'flat' | 'outlined';

interface AppCardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  variant?: CardVariant;
  padding?: number;
}

export const AppCard: React.FC<AppCardProps> = ({
  children,
  onPress,
  style,
  variant = 'elevated',
  padding,
}) => {
  const styles = useThemedStyles((theme: Theme) => {
    const baseStyle: ViewStyle = {
      borderRadius: theme.borderRadius.lg,
      backgroundColor: theme.colors.surface,
    };

    let variantStyle: ViewStyle = {};

    switch (variant) {
      case 'elevated':
        variantStyle = {
          ...theme.shadows.low,
          backgroundColor: theme.colors.surfaceElevated,
        };
        break;
      case 'flat':
        variantStyle = {
          backgroundColor: theme.colors.surface,
        };
        break;
      case 'outlined':
        variantStyle = {
          borderWidth: 1,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface,
        };
        break;
    }

    return StyleSheet.create({
      container: {
        ...baseStyle,
        ...variantStyle,
        padding: padding ?? theme.spacing.lg,
      } as ViewStyle,
    });
  });

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.container,
          pressed && { opacity: 0.95, transform: [{ scale: 0.99 }] },
          style,
        ]}
        accessibilityRole="button"
      >
        {children}
      </Pressable>
    );
  }

  return (
    <View style={[styles.container, style]}>
      {children}
    </View>
  );
};
