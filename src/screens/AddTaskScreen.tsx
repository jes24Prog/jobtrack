import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemedStyles } from '@theme/styled';
import { Theme, useTheme } from '@theme/ThemeContext';
import { RootStackParamList } from '@navigation/types';
import { useTasks } from '@hooks/useTasks';
import { useApplications } from '@hooks/useApplications';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppInput, AppButton, AppDatePicker, Icon, LoadingOverlay } from '@components';
import { Task } from '@types';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'AddTask'>;

export const AddTaskScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { createTask } = useTasks();
  const { applications, loadApplications } = useApplications();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [priority, setPriority] = useState<Task['priority']>('medium');
  const [selectedAppId, setSelectedAppId] = useState(route.params?.applicationId ?? '');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadApplications({ is_archived: false });
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a task title.');
      return;
    }
    setSubmitting(true);
    try {
      await createTask({
        application_id: selectedAppId || null,
        title: title.trim(),
        description: description || null,
        due_date: dueDate,
        priority,
        is_completed: false,
        completed_at: null,
        notes: '',
        parent_id: null,
        is_recurring: false,
        recurring_interval: null,
      });
      navigation.goBack();
    } catch {
      Alert.alert('Error', 'Failed to create task.');
    } finally {
      setSubmitting(false);
    }
  }, [title, description, dueDate, priority, selectedAppId, createTask, navigation]);

  const styles = useThemedStyles((t: Theme) => {
    return StyleSheet.create({
      safeArea: { flex: 1, backgroundColor: t.colors.background } as ViewStyle,
      header: {
        flexDirection: 'row' as const, alignItems: 'center' as const,
        justifyContent: 'space-between' as const, paddingTop: insets.top + t.spacing.sm,
        paddingBottom: t.spacing.md, paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      headerTitle: { fontSize: t.fontSize.xl, fontWeight: t.fontWeight.bold as TextStyle['fontWeight'], color: t.colors.text } as TextStyle,
      headerBtn: { padding: t.spacing.sm } as ViewStyle,
      content: { flex: 1, paddingHorizontal: t.spacing.lg } as ViewStyle,
      sectionTitle: {
        fontSize: t.fontSize.sm, color: theme.colors.textTertiary,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
        textTransform: 'uppercase' as const, letterSpacing: 1,
        marginBottom: t.spacing.sm, marginTop: t.spacing.xl,
      } as TextStyle,
      typeRow: {
        flexDirection: 'row' as const, gap: t.spacing.sm, marginBottom: t.spacing.md,
      } as ViewStyle,
      typeChip: {
        paddingHorizontal: t.spacing.md, paddingVertical: t.spacing.sm,
        borderRadius: t.borderRadius.lg, borderWidth: 1.5, borderColor: t.colors.border,
        backgroundColor: t.colors.surface,
      } as ViewStyle,
      typeChipActive: { borderColor: t.colors.primary, backgroundColor: t.colors.primary + '15' } as ViewStyle,
      typeChipText: { fontSize: t.fontSize.sm, color: t.colors.textSecondary } as TextStyle,
      typeChipTextActive: { color: t.colors.primary, fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'] } as TextStyle,
      footer: {
        flexDirection: 'row' as const, paddingHorizontal: t.spacing.lg,
        paddingVertical: t.spacing.lg, paddingBottom: insets.bottom + t.spacing.lg,
        gap: t.spacing.md, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: t.colors.borderLight,
      } as ViewStyle,
      footerBtn: { flex: 1 } as ViewStyle,
    });
  });

  return (
    <KeyboardAvoidingView style={styles.safeArea} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.headerBtn} accessibilityLabel="Cancel">
          <Icon name="close" size={24} color={theme.colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>New Task</Text>
        <View style={styles.headerBtn} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <AppInput label="Task Title" value={title} onChangeText={setTitle} placeholder="e.g. Prepare for interview" leftIcon="checkbox-marked-circle-outline" />
        <AppInput label="Description" value={description} onChangeText={setDescription} multiline numberOfLines={3} />
        <AppDatePicker label="Due Date" value={dueDate} onChange={setDueDate} />

        <Text style={styles.sectionTitle}>Priority</Text>
        <View style={styles.typeRow}>
          {(['low', 'medium', 'high', 'urgent'] as const).map((p) => (
            <Pressable key={p} style={[styles.typeChip, priority === p && styles.typeChipActive]} onPress={() => setPriority(p)}>
              <Text style={[styles.typeChipText, priority === p && styles.typeChipTextActive]}>{p.charAt(0).toUpperCase() + p.slice(1)}</Text>
            </Pressable>
          ))}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.footerBtn}>
          <AppButton title="Cancel" onPress={() => navigation.goBack()} variant="secondary" fullWidth />
        </View>
        <View style={styles.footerBtn}>
          <AppButton title="Create" onPress={handleSubmit} variant="primary" fullWidth loading={submitting} />
        </View>
      </View>

      <LoadingOverlay visible={submitting} message="Creating task..." />
    </KeyboardAvoidingView>
  );
};
