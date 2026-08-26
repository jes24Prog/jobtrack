import React, { useCallback, useState } from 'react';
import { View, TextInput, Pressable, StyleSheet, ViewStyle } from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';
import { Icon } from './Icon';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onClear?: () => void;
  autoFocus?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = 'Search...',
  onClear,
  autoFocus = false,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleClear = useCallback(() => {
    onChangeText('');
    onClear?.();
  }, [onChangeText, onClear]);

  const styles = useThemedStyles((theme: Theme) => {
    return StyleSheet.create({
      container: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        borderWidth: 1.5,
        borderColor: isFocused ? theme.colors.primary : theme.colors.border,
        paddingHorizontal: theme.spacing.md,
        height: 48,
      } as ViewStyle,
      searchIcon: {
        marginRight: theme.spacing.sm,
      },
      input: {
        flex: 1,
        fontSize: theme.fontSize.md,
        color: theme.colors.text,
        paddingVertical: 0,
      },
      clearButton: {
        padding: theme.spacing.xs,
        marginLeft: theme.spacing.xs,
      } as ViewStyle,
    });
  });

  return (
    <View style={styles.container} accessibilityRole="search">
      <View style={styles.searchIcon}>
        <Icon
          name="magnify"
          size={20}
          color={isFocused ? '#4F46E5' : '#94A3B8'}
        />
      </View>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#94A3B8"
        style={styles.input}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        autoFocus={autoFocus}
        returnKeyType="search"
        accessibilityLabel={placeholder}
      />
      {value.length > 0 && (
        <Pressable
          onPress={handleClear}
          style={styles.clearButton}
          accessibilityLabel="Clear search"
          accessibilityRole="button"
        >
          <Icon name="close-circle" size={18} color="#94A3B8" />
        </Pressable>
      )}
    </View>
  );
};
