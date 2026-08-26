import React from 'react';
import {
  Pressable,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';
import { Icon } from './Icon';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'text' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  icon?: string;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  style?: ViewStyle;
}

const getVariantStyles = (
  theme: Theme,
  variant: ButtonVariant,
): { container: ViewStyle; text: TextStyle } => {
  switch (variant) {
    case 'primary':
      return {
        container: {
          backgroundColor: theme.colors.primary,
        },
        text: { color: '#FFFFFF' },
      };
    case 'secondary':
      return {
        container: {
          backgroundColor: theme.colors.surface,
        },
        text: { color: theme.colors.text },
      };
    case 'outline':
      return {
        container: {
          backgroundColor: 'transparent',
          borderWidth: 1.5,
          borderColor: theme.colors.primary,
        },
        text: { color: theme.colors.primary },
      };
    case 'text':
      return {
        container: {
          backgroundColor: 'transparent',
        },
        text: { color: theme.colors.primary },
      };
    case 'danger':
      return {
        container: {
          backgroundColor: theme.colors.error,
        },
        text: { color: '#FFFFFF' },
      };
  }
};

const getSizeStyles = (
  theme: Theme,
  size: ButtonSize,
): { container: ViewStyle; text: TextStyle; iconSize: number } => {
  switch (size) {
    case 'sm':
      return {
        container: {
          height: 36,
          paddingHorizontal: theme.spacing.md,
        },
        text: { fontSize: theme.fontSize.sm },
        iconSize: theme.iconSize.sm,
      };
    case 'md':
      return {
        container: {
          height: 44,
          paddingHorizontal: theme.spacing.xl,
        },
        text: { fontSize: theme.fontSize.md },
        iconSize: theme.iconSize.md,
      };
    case 'lg':
      return {
        container: {
          height: 52,
          paddingHorizontal: theme.spacing.xxl,
        },
        text: { fontSize: theme.fontSize.lg },
        iconSize: theme.iconSize.lg,
      };
  }
};

export const AppButton: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary' as ButtonVariant,
  size = 'md' as ButtonSize,
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  style,
}) => {
  const styles = useThemedStyles((theme: Theme) => {
    const vStyles = getVariantStyles(theme, variant);
    const sStyles = getSizeStyles(theme, size);

    return {
      container: {
        ...vStyles.container,
        ...sStyles.container,
        borderRadius: theme.borderRadius.lg,
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        opacity: disabled || loading ? 0.5 : 1,
        ...(fullWidth ? { width: '100%' } : {}),
      } as ViewStyle,
      text: {
        ...vStyles.text,
        ...sStyles.text,
        fontWeight: theme.fontWeight.semibold as TextStyle['fontWeight'],
        marginHorizontal: icon ? theme.spacing.xs : 0,
      } as TextStyle,
      iconSize: sStyles.iconSize,
      iconColor: vStyles.text.color,
    };
  });

  const content = (
    <>
      {loading ? (
        <ActivityIndicator
          size="small"
          color={styles.iconColor as string}
        />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <Icon
              name={icon}
              size={styles.iconSize as number}
              color={styles.iconColor as string}
            />
          )}
          <Text style={styles.text}>{title}</Text>
          {icon && iconPosition === 'right' && (
            <Icon
              name={icon}
              size={styles.iconSize as number}
              color={styles.iconColor as string}
            />
          )}
        </>
      )}
    </>
  );

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.container,
        pressed && { opacity: 0.8 },
        style,
      ]}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
    >
      {content}
    </Pressable>
  );
};
