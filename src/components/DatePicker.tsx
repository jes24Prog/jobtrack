import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  Pressable,
  Modal,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Platform,
} from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';
import { Icon } from './Icon';

interface AppDatePickerProps {
  value: Date | null;
  onChange: (date: Date) => void;
  minimumDate?: Date;
  maximumDate?: Date;
  label?: string;
  placeholder?: string;
}

const formatDate = (date: Date): string => {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
};

export const AppDatePicker: React.FC<AppDatePickerProps> = ({
  value,
  onChange,
  minimumDate,
  maximumDate,
  label,
  placeholder = 'Select date',
}) => {
  const [showPicker, setShowPicker] = useState(false);

  const handlePress = useCallback(() => {
    setShowPicker(true);
  }, []);

  const handleChange = useCallback(
    (_event: DateTimePickerEvent, selectedDate?: Date) => {
      if (Platform.OS === 'android') {
        setShowPicker(false);
      }
      if (selectedDate) {
        onChange(selectedDate);
      }
    },
    [onChange],
  );

  const handleDone = useCallback(() => {
    setShowPicker(false);
  }, []);

  const handleCancel = useCallback(() => {
    setShowPicker(false);
  }, []);

  const styles = useThemedStyles((theme: Theme) => {
    return StyleSheet.create({
      container: {
        marginBottom: theme.spacing.md,
      } as ViewStyle,
      label: {
        fontSize: theme.fontSize.sm,
        fontWeight: theme.fontWeight.medium as TextStyle['fontWeight'],
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.xs,
      } as TextStyle,
      trigger: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        justifyContent: 'space-between' as const,
        borderWidth: 1.5,
        borderColor: value ? theme.colors.primary : theme.colors.border,
        borderRadius: theme.borderRadius.lg,
        backgroundColor: theme.colors.surface,
        paddingHorizontal: theme.spacing.md,
        minHeight: 52,
      } as ViewStyle,
      triggerText: {
        fontSize: theme.fontSize.lg,
        color: value ? theme.colors.text : theme.colors.textTertiary,
      } as TextStyle,
      modalOverlay: {
        flex: 1,
        backgroundColor: theme.colors.overlay,
        justifyContent: 'center' as const,
        alignItems: 'center' as const,
      } as ViewStyle,
      modalContent: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.xl,
        padding: theme.spacing.lg,
        width: '90%' as unknown as number,
        maxWidth: 400,
      } as ViewStyle,
      modalHeader: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        justifyContent: 'space-between' as const,
        marginBottom: theme.spacing.md,
      } as ViewStyle,
      modalTitle: {
        fontSize: theme.fontSize.xl,
        fontWeight: theme.fontWeight.semibold as TextStyle['fontWeight'],
        color: theme.colors.text,
      } as TextStyle,
      modalActions: {
        flexDirection: 'row' as const,
        justifyContent: 'flex-end' as const,
        marginTop: theme.spacing.md,
        gap: theme.spacing.sm,
      } as ViewStyle,
      actionButton: {
        paddingHorizontal: theme.spacing.lg,
        paddingVertical: theme.spacing.sm,
        borderRadius: theme.borderRadius.md,
      } as ViewStyle,
      doneText: {
        fontSize: theme.fontSize.md,
        fontWeight: theme.fontWeight.semibold as TextStyle['fontWeight'],
        color: theme.colors.primary,
      } as TextStyle,
      cancelText: {
        fontSize: theme.fontSize.md,
        color: theme.colors.textSecondary,
      } as TextStyle,
    });
  });

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <Pressable
        onPress={handlePress}
        style={styles.trigger}
        accessibilityRole="button"
        accessibilityLabel={label ?? placeholder}
      >
        <Text style={styles.triggerText}>
          {value ? formatDate(value) : placeholder}
        </Text>
        <Icon
          name="calendar"
          size={20}
          color={value ? '#4F46E5' : '#94A3B8'}
        />
      </Pressable>

      {Platform.OS === 'android' && showPicker && (
        <DateTimePicker
          value={value ?? new Date()}
          mode="date"
          display="default"
          onChange={handleChange}
          minimumDate={minimumDate}
          maximumDate={maximumDate}
        />
      )}

      {Platform.OS === 'ios' && showPicker && (
        <Modal transparent animationType="fade" visible={showPicker}>
          <Pressable style={styles.modalOverlay} onPress={handleDone}>
            <Pressable style={styles.modalContent} onPress={() => {}}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Select Date</Text>
              </View>
              <DateTimePicker
                value={value ?? new Date()}
                mode="date"
                display="spinner"
                onChange={handleChange}
                minimumDate={minimumDate}
                maximumDate={maximumDate}
              />
              <View style={styles.modalActions}>
                <Pressable
                  onPress={handleCancel}
                  style={styles.actionButton}
                  accessibilityLabel="Cancel"
                >
                  <Text style={styles.cancelText}>Cancel</Text>
                </Pressable>
                <Pressable
                  onPress={handleDone}
                  style={styles.actionButton}
                  accessibilityLabel="Done"
                >
                  <Text style={styles.doneText}>Done</Text>
                </Pressable>
              </View>
            </Pressable>
          </Pressable>
        </Modal>
      )}
    </View>
  );
};
