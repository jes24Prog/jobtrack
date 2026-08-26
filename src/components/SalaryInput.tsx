import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';
import { Icon } from './Icon';

interface SalaryInputProps {
  salaryMin: string;
  salaryMax: string;
  currency: string;
  onMinChange: (value: string) => void;
  onMaxChange: (value: string) => void;
  onCurrencyChange: (currency: string) => void;
}

const CURRENCIES = ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY', 'CHF', 'INR', 'BRL', 'MXN'];

export const SalaryInput: React.FC<SalaryInputProps> = ({
  salaryMin,
  salaryMax,
  currency,
  onMinChange,
  onMaxChange,
  onCurrencyChange,
}) => {
  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);

  const handleCurrencySelect = useCallback(
    (selected: string) => {
      onCurrencyChange(selected);
      setShowCurrencyPicker(false);
    },
    [onCurrencyChange],
  );

  const styles = useThemedStyles((theme: Theme) => {
    return StyleSheet.create({
      container: {
        marginBottom: theme.spacing.md,
      } as ViewStyle,
      label: {
        fontSize: theme.fontSize.sm,
        fontWeight: theme.fontWeight.medium as TextStyle['fontWeight'],
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.sm,
      } as TextStyle,
      row: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        gap: theme.spacing.sm,
      } as ViewStyle,
      inputWrapper: {
        flex: 1,
        borderWidth: 1.5,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.lg,
        backgroundColor: theme.colors.surface,
        paddingHorizontal: theme.spacing.md,
        minHeight: 48,
        justifyContent: 'center' as const,
      } as ViewStyle,
      input: {
        fontSize: theme.fontSize.md,
        color: theme.colors.text,
        paddingVertical: theme.spacing.sm,
      },
      separator: {
        fontSize: theme.fontSize.lg,
        color: theme.colors.textTertiary,
        fontWeight: theme.fontWeight.medium as TextStyle['fontWeight'],
      } as TextStyle,
      currencyButton: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        borderWidth: 1.5,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.lg,
        backgroundColor: theme.colors.surface,
        paddingHorizontal: theme.spacing.md,
        minHeight: 48,
        minWidth: 80,
      } as ViewStyle,
      currencyText: {
        fontSize: theme.fontSize.md,
        fontWeight: theme.fontWeight.semibold as TextStyle['fontWeight'],
        color: theme.colors.text,
        marginRight: theme.spacing.xs,
      } as TextStyle,
      dropdown: {
        position: 'absolute' as const,
        top: 56,
        right: 0,
        backgroundColor: theme.colors.surfaceElevated,
        borderRadius: theme.borderRadius.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
        ...theme.shadows.medium,
        zIndex: 1000,
        maxHeight: 250,
        width: 120,
      } as ViewStyle,
      currencyOption: {
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm + 2,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: theme.colors.borderLight,
      } as ViewStyle,
      currencyOptionText: {
        fontSize: theme.fontSize.md,
        color: theme.colors.text,
        fontWeight: theme.fontWeight.medium as TextStyle['fontWeight'],
      } as TextStyle,
      selectedOption: {
        backgroundColor: theme.colors.primaryLight,
      } as ViewStyle,
    });
  });

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Salary Range</Text>
      <View style={styles.row}>
        <View style={styles.inputWrapper}>
          <TextInput
            value={salaryMin}
            onChangeText={onMinChange}
            placeholder="Min"
            placeholderTextColor="#94A3B8"
            keyboardType="numeric"
            style={styles.input}
            accessibilityLabel="Minimum salary"
          />
        </View>

        <Text style={styles.separator}>-</Text>

        <View style={styles.inputWrapper}>
          <TextInput
            value={salaryMax}
            onChangeText={onMaxChange}
            placeholder="Max"
            placeholderTextColor="#94A3B8"
            keyboardType="numeric"
            style={styles.input}
            accessibilityLabel="Maximum salary"
          />
        </View>

        <View style={{ position: 'relative' }}>
          <Pressable
            onPress={() => setShowCurrencyPicker((prev) => !prev)}
            style={styles.currencyButton}
            accessibilityLabel={`Currency: ${currency}`}
            accessibilityRole="button"
          >
            <Text style={styles.currencyText}>{currency}</Text>
            <Icon
              name={showCurrencyPicker ? 'chevron-up' : 'chevron-down'}
              size={16}
              color="#94A3B8"
            />
          </Pressable>

          {showCurrencyPicker && (
            <View style={styles.dropdown}>
              <FlatList
                data={CURRENCIES}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <Pressable
                    onPress={() => handleCurrencySelect(item)}
                    style={[
                      styles.currencyOption,
                      item === currency && styles.selectedOption,
                    ]}
                    accessibilityRole="button"
                    accessibilityLabel={`Select ${item}`}
                  >
                    <Text style={styles.currencyOptionText}>{item}</Text>
                  </Pressable>
                )}
                showsVerticalScrollIndicator={false}
              />
            </View>
          )}
        </View>
      </View>
    </View>
  );
};
