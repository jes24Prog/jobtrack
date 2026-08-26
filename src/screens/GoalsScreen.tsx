import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemedStyles } from '@theme/styled';
import { Theme, useTheme } from '@theme/ThemeContext';
import { AnalyticsStackParamList } from '@navigation/types';
import { useGoals } from '@hooks/useGoals';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Goal } from '@types';
import { ProgressCard, EmptyState, ConfirmDialog, AppButton, AppCard, Icon } from '@components';

type Nav = NativeStackNavigationProp<AnalyticsStackParamList, 'Goals'>;

export const GoalsScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { goals, loading, loadGoals, createGoal, updateGoal, deleteGoal, incrementProgress } = useGoals();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTarget, setNewTarget] = useState('10');
  const [newType, setNewType] = useState<Goal['type']>('applications');
  const [newPeriod, setNewPeriod] = useState<Goal['period']>('weekly');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    loadGoals();
  }, []);

  const handleAdd = useCallback(async () => {
    if (!newTitle.trim()) {
      Alert.alert('Error', 'Please enter a goal title.');
      return;
    }
    const target = parseInt(newTarget, 10);
    if (isNaN(target) || target <= 0) {
      Alert.alert('Error', 'Please enter a valid target number.');
      return;
    }
    const now = new Date();
    await createGoal({
      title: newTitle.trim(),
      target,
      current: 0,
      type: newType,
      period: newPeriod,
      start_date: now,
      end_date: null,
    });
    setNewTitle('');
    setNewTarget('10');
    setShowAddForm(false);
  }, [newTitle, newTarget, newType, newPeriod, createGoal]);

  const handleDelete = useCallback(async () => {
    if (deleteId) {
      await deleteGoal(deleteId);
      setDeleteId(null);
    }
  }, [deleteId, deleteGoal]);

  const handleIncrement = useCallback(
    async (id: string) => {
      await incrementProgress(id);
    },
    [incrementProgress],
  );

  const formatGoalType = (type: Goal['type']): string => {
    switch (type) {
      case 'applications': return 'Applications';
      case 'interviews': return 'Interviews';
      case 'offers': return 'Offers';
      case 'other': return 'Other';
    }
  };

  const styles = useThemedStyles((t: Theme) => {
    return StyleSheet.create({
      safeArea: {
        flex: 1,
        backgroundColor: t.colors.background,
      } as ViewStyle,
      header: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        paddingTop: insets.top + t.spacing.sm,
        paddingBottom: t.spacing.md,
        paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      headerBtn: {
        padding: t.spacing.sm,
        marginRight: t.spacing.sm,
      } as ViewStyle,
      headerTitle: {
        fontSize: t.fontSize.xl,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text,
        flex: 1,
      } as TextStyle,
      content: {
        flex: 1,
        paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      addForm: {
        marginBottom: t.spacing.xl,
      } as ViewStyle,
      formInput: {
        borderWidth: 1.5,
        borderColor: t.colors.border,
        borderRadius: t.borderRadius.lg,
        paddingHorizontal: t.spacing.md,
        paddingVertical: t.spacing.sm,
        fontSize: t.fontSize.md,
        color: t.colors.text,
        backgroundColor: t.colors.surface,
        marginBottom: t.spacing.sm,
      } as TextStyle,
      formRow: {
        flexDirection: 'row' as const,
        gap: t.spacing.sm,
        marginBottom: t.spacing.sm,
      } as ViewStyle,
      typeChip: {
        flex: 1,
        paddingVertical: t.spacing.sm,
        borderRadius: t.borderRadius.lg,
        borderWidth: 1.5,
        borderColor: t.colors.border,
        backgroundColor: t.colors.surface,
        alignItems: 'center' as const,
      } as ViewStyle,
      typeChipActive: {
        borderColor: t.colors.primary,
        backgroundColor: t.colors.primary + '15',
      } as ViewStyle,
      typeChipText: {
        fontSize: t.fontSize.sm,
        color: t.colors.textSecondary,
      } as TextStyle,
      typeChipTextActive: {
        color: t.colors.primary,
        fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'],
      } as TextStyle,
      goalActions: {
        flexDirection: 'row' as const,
        gap: t.spacing.sm,
        marginTop: t.spacing.sm,
      } as ViewStyle,
      actionBtn: {
        flex: 1,
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        paddingVertical: t.spacing.sm,
        borderRadius: t.borderRadius.lg,
        borderWidth: 1,
        borderColor: t.colors.border,
      } as ViewStyle,
      deleteBtn: {
        borderColor: t.colors.error + '50',
        backgroundColor: t.colors.errorLight + '30',
      } as ViewStyle,
      deleteText: {
        fontSize: t.fontSize.sm,
        color: theme.colors.error,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
        marginLeft: t.spacing.xs,
      } as TextStyle,
      incrementBtn: {
        borderColor: t.colors.primary + '50',
        backgroundColor: t.colors.primary + '10',
      } as ViewStyle,
      incrementText: {
        fontSize: t.fontSize.sm,
        color: theme.colors.primary,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
        marginLeft: t.spacing.xs,
      } as TextStyle,
      typeLabel: {
        fontSize: t.fontSize.xs,
        color: theme.colors.textTertiary,
        textTransform: 'uppercase' as const,
        letterSpacing: 1,
        marginBottom: t.spacing.xs,
      } as TextStyle,
    });
  });

  return (
    <View style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.headerBtn} accessibilityLabel="Go back">
          <Icon name="arrow-left" size={24} color={theme.colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Goals</Text>
        <Pressable
          style={styles.headerBtn}
          onPress={() => setShowAddForm((prev) => !prev)}
          accessibilityLabel="Add goal"
        >
          <Icon name={showAddForm ? 'close' : 'plus'} size={24} color={theme.colors.primary} />
        </Pressable>
      </View>

      <View style={styles.content}>
        {showAddForm && (
          <View style={styles.addForm}>
            <AppCard variant="elevated" padding={16}>
              <Text style={[styles.typeLabel, { marginBottom: t.spacing.sm }]}>New Goal</Text>
              <View style={styles.formInput}>
                <Text style={{ color: newTitle ? theme.colors.text : theme.colors.textTertiary, fontSize: theme.fontSize.md }}>
                  {newTitle || 'Enter goal title...'}
                </Text>
              </View>
              <View style={styles.formRow}>
                {(['applications', 'interviews', 'offers', 'other'] as const).map((tp) => (
                  <Pressable
                    key={tp}
                    style={[styles.typeChip, newType === tp && styles.typeChipActive]}
                    onPress={() => setNewType(tp)}
                  >
                    <Text style={[styles.typeChipText, newType === tp && styles.typeChipTextActive]}>
                      {formatGoalType(tp)}
                    </Text>
                  </Pressable>
                ))}
              </View>
              <View style={styles.formRow}>
                {(['weekly', 'monthly'] as const).map((p) => (
                  <Pressable
                    key={p}
                    style={[styles.typeChip, newPeriod === p && styles.typeChipActive]}
                    onPress={() => setNewPeriod(p)}
                  >
                    <Text style={[styles.typeChipText, newPeriod === p && styles.typeChipTextActive]}>
                      {p.charAt(0).toUpperCase() + p.slice(1)}
                    </Text>
                  </Pressable>
                ))}
              </View>
              <AppButton title="Create Goal" onPress={handleAdd} variant="primary" fullWidth size="sm" />
            </AppCard>
          </View>
        )}

        <FlatList
          data={goals}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={{ marginBottom: t.spacing.md }}>
              <ProgressCard title={item.title} current={item.current} target={item.target} color={theme.colors.primary} />
              <View style={styles.goalActions}>
                <Pressable
                  style={[styles.actionBtn, styles.incrementBtn]}
                  onPress={() => handleIncrement(item.id)}
                  disabled={item.current >= item.target}
                >
                  <Icon name="plus" size={16} color={theme.colors.primary} />
                  <Text style={styles.incrementText}>Add Progress</Text>
                </Pressable>
                <Pressable
                  style={[styles.actionBtn, styles.deleteBtn]}
                  onPress={() => setDeleteId(item.id)}
                >
                  <Icon name="delete-outline" size={16} color={theme.colors.error} />
                  <Text style={styles.deleteText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <EmptyState
              icon="flag-outline"
              title="No Goals Set"
              message="Create goals to track your job search progress."
              actionTitle="Create Goal"
              onAction={() => setShowAddForm(true)}
            />
          }
          showsVerticalScrollIndicator={false}
        />
      </View>

      <ConfirmDialog
        visible={deleteId !== null}
        title="Delete Goal"
        message="Are you sure you want to delete this goal?"
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        variant="danger"
      />
    </View>
  );
};
