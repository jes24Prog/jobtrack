import React, { useState, useCallback } from 'react';
import {
  View,
  TextInput,
  Text,
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TextInputProps,
} from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';
import { Icon } from './Icon';

interface AppInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  secureTextEntry?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  keyboardType?: TextInputProps['keyboardType'];
  autoCapitalize?: TextInputProps['autoCapitalize'];
  maxLength?: number;
  editable?: boolean;
  leftIcon?: string;
  rightIcon?: string;
  onRightIconPress?: () => void;
  style?: ViewStyle;
}

export const AppInput: React.FC<AppInputProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  secureTextEntry = false,
  multiline = false,
  numberOfLines = 1,
  keyboardType = 'default',
  autoCapitalize = 'none',
  maxLength,
  editable = true,
  leftIcon,
  rightIcon,
  onRightIconPress,
  style,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isSecureVisible, setIsSecureVisible] = useState(false);

  const handleFocus = useCallback(() => setIsFocused(true), []);
  const handleBlur = useCallback(() => setIsFocused(false), []);

  const toggleSecure = useCallback(() => {
    setIsSecureVisible((prev) => !prev);
  }, []);

  const isFloating = isFocused || value.length > 0;

  const styles = useThemedStyles((theme: Theme) => {
    const hasError = !!error;
    const isDisabled = !editable;

    return {
      container: {
        marginBottom: theme.spacing.md,
      } as ViewStyle,
      inputWrapper: {
        borderWidth: 1.5,
        borderColor: hasError
          ? theme.colors.error
          : isFocused
            ? theme.colors.primary
            : theme.colors.border,
        borderRadius: theme.borderRadius.lg,
        backgroundColor: isDisabled ? theme.colors.borderLight : theme.colors.surface,
        flexDirection: 'row' as const,
        alignItems: multiline ? ('flex-start' as const) : ('center' as const),
        paddingHorizontal: theme.spacing.md,
        minHeight: multiline ? 80 + (numberOfLines - 1) * 20 : 52,
        paddingTop: isFloating ? theme.spacing.xl + theme.spacing.sm : theme.spacing.md,
        paddingBottom: theme.spacing.md,
      } as ViewStyle,
      floatingLabel: {
        position: 'absolute' as const,
        left: leftIcon ? theme.spacing.xl + theme.spacing.md : theme.spacing.md,
        top: isFloating ? theme.spacing.xs : theme.spacing.lg,
        fontSize: isFloating ? theme.fontSize.xs : theme.fontSize.lg,
        color: hasError
          ? theme.colors.error
          : isFocused
            ? theme.colors.primary
            : theme.colors.textTertiary,
        fontWeight: (isFloating
          ? theme.fontWeight.medium
          : theme.fontWeight.regular) as TextStyle['fontWeight'],
      },
      input: {
        flex: 1,
        fontSize: theme.fontSize.lg,
        color: isDisabled ? theme.colors.textTertiary : theme.colors.text,
        paddingVertical: 0,
        ...(multiline ? { textAlignVertical: 'top' as const, paddingTop: theme.spacing.xs } : {}),
      },
      leftIconContainer: {
        marginRight: theme.spacing.sm,
        marginTop: isFloating ? theme.spacing.xs : 0,
      },
      rightIconContainer: {
        marginLeft: theme.spacing.sm,
        marginTop: isFloating ? theme.spacing.xs : 0,
      },
      errorText: {
        fontSize: theme.fontSize.sm,
        color: theme.colors.error,
        marginTop: theme.spacing.xs,
        marginLeft: theme.spacing.xs,
      },
      placeholder: {
        color: theme.colors.textTertiary,
      },
    };
  });

  const getEffectiveRightIcon = (): string | undefined => {
    if (secureTextEntry) {
      return isSecureVisible ? 'eye-off' : 'eye';
    }
    return rightIcon;
  };

  const effectiveRightIcon = getEffectiveRightIcon();

  return (
    <View style={[styles.container, style]}>
      <View style={styles.inputWrapper}>
        {leftIcon && (
          <View style={styles.leftIconContainer}>
            <Icon
              name={leftIcon}
              size={20}
              color={error ? '#EF4444' : isFocused ? '#4F46E5' : '#94A3B8'}
            />
          </View>
        )}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={isFloating ? undefined : placeholder}
          placeholderTextColor="#94A3B8"
          secureTextEntry={secureTextEntry && !isSecureVisible}
          multiline={multiline}
          numberOfLines={numberOfLines}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          maxLength={maxLength}
          editable={editable}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={[styles.input, { textAlignVertical: multiline ? 'top' : 'center' }]}
          accessibilityLabel={label}
        />

        <Text style={[styles.floatingLabel]} pointerEvents="none">
          {label}
        </Text>

        {effectiveRightIcon && (
          <Pressable
            onPress={secureTextEntry ? toggleSecure : onRightIconPress}
            style={styles.rightIconContainer}
            accessibilityLabel={secureTextEntry ? 'Toggle password visibility' : rightIcon}
            accessibilityRole="button"
          >
            <Icon
              name={effectiveRightIcon}
              size={20}
              color={error ? '#EF4444' : '#94A3B8'}
            />
          </Pressable>
        )}
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};
