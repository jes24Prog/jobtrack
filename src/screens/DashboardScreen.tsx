import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';
import { DashboardStackParamList } from '@navigation/types';
import { useApplications } from '@hooks/useApplications';
import { useInterviews } from '@hooks/useInterviews';
import { useTasks } from '@hooks/useTasks';
import {
  StatisticCard,
  AppCard,
  EmptyState,
  SkeletonCard,
  Icon,
  PriorityBadge,
  AppButton,
} from '@components';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Nav = NativeStackNavigationProp<DashboardStackParamList, 'DashboardMain'>;

export const DashboardScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { stats, funnel, loadStats, loadFunnel, loading, applications, loadApplications } = useApplications();
  const { upcoming, loadUpcoming, loading: interviewsLoading } = useInterviews();
  const { incomplete, loadTasks, loading: tasksLoading } = useTasks();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = useCallback(async () => {
    await Promise.all([
      loadStats(),
      loadFunnel(),
      loadUpcoming(),
      loadTasks(),
      loadApplications({ is_archived: false }),
    ]);
  }, [loadStats, loadFunnel, loadUpcoming, loadTasks, loadApplications]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  }, [loadData]);

  const isLoading = loading && !refreshing && !stats;

  const styles = useThemedStyles((t: Theme) => {
    return StyleSheet.create({
      scrollContent: {
        paddingHorizontal: t.spacing.lg,
        paddingBottom: t.spacing.xxxxl,
      } as ViewStyle,
      header: {
        flexDirection: 'row' as const,
        justifyContent: 'space-between' as const,
        alignItems: 'center' as const,
        paddingTop: insets.top + t.spacing.md,
        paddingBottom: t.spacing.xl,
        paddingHorizontal: t.spacing.lg,
        backgroundColor: t.colors.background,
      } as ViewStyle,
      greeting: {
        fontSize: t.fontSize.xs,
        color: t.colors.textSecondary,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
      } as TextStyle,
      title: {
        fontSize: t.fontSize.xxxxl,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text,
        marginTop: t.spacing.xs,
      } as TextStyle,
      statsGrid: {
        flexDirection: 'row' as const,
        flexWrap: 'wrap' as const,
        gap: t.spacing.md,
        marginBottom: t.spacing.xxl,
      } as ViewStyle,
      statCard: {
        flex: 1,
        minWidth: '47%' as unknown as number,
      } as ViewStyle,
      sectionTitle: {
        fontSize: t.fontSize.xl,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text,
        marginBottom: t.spacing.md,
      } as TextStyle,
      sectionHeader: {
        flexDirection: 'row' as const,
        justifyContent: 'space-between' as const,
        alignItems: 'center' as const,
        marginBottom: t.spacing.md,
      } as ViewStyle,
      seeAllText: {
        fontSize: t.fontSize.sm,
        color: t.colors.primary,
        fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'],
      } as TextStyle,
      funnelBar: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        marginBottom: t.spacing.md,
      } as ViewStyle,
      funnelLabel: {
        width: 100,
        fontSize: t.fontSize.sm,
        color: t.colors.textSecondary,
      } as TextStyle,
      funnelTrack: {
        flex: 1,
        height: 10,
        backgroundColor: t.colors.borderLight,
        borderRadius: t.borderRadius.full,
        overflow: 'hidden' as const,
        marginHorizontal: t.spacing.sm,
      } as ViewStyle,
      funnelFill: {
        height: '100%' as unknown as number,
        borderRadius: t.borderRadius.full,
      } as ViewStyle,
      funnelCount: {
        width: 30,
        fontSize: t.fontSize.sm,
        fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'],
        color: t.colors.text,
        textAlign: 'right' as const,
      } as TextStyle,
      eventCard: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        paddingVertical: t.spacing.md,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: t.colors.borderLight,
      } as ViewStyle,
      eventIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        marginRight: t.spacing.md,
      } as ViewStyle,
      eventInfo: {
        flex: 1,
      } as ViewStyle,
      eventTitle: {
        fontSize: t.fontSize.md,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
        color: t.colors.text,
      } as TextStyle,
      eventSubtitle: {
        fontSize: t.fontSize.sm,
        color: t.colors.textSecondary,
        marginTop: 2,
      } as TextStyle,
      quickActions: {
        flexDirection: 'row' as const,
        gap: t.spacing.md,
        marginTop: t.spacing.xxl,
      } as ViewStyle,
      quickAction: {
        flex: 1,
        alignItems: 'center' as const,
        paddingVertical: t.spacing.lg,
        borderRadius: t.borderRadius.lg,
        backgroundColor: t.colors.surface,
        borderWidth: 1,
        borderColor: t.colors.border,
      } as ViewStyle,
      quickActionIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        marginBottom: t.spacing.sm,
      } as ViewStyle,
      quickActionText: {
        fontSize: t.fontSize.xs,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
        color: t.colors.textSecondary,
        textAlign: 'center' as const,
      } as TextStyle,
      loadingContainer: {
        flex: 1,
        paddingTop: t.spacing.xxxxl,
        paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      topActions: {
        flexDirection: 'row' as const,
        gap: t.spacing.sm,
      } as ViewStyle,
      iconButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        backgroundColor: t.colors.surface,
        borderWidth: 1,
        borderColor: t.colors.border,
      } as ViewStyle,
    });
  });

  if (isLoading) {
    return (
      <>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Dashboard</Text>
            <Text style={styles.title}>Overview</Text>
          </View>
        </View>
        <View style={styles.loadingContainer}>
          <SkeletonCard />
          <SkeletonCard style={{ marginTop: t.spacing.md }} />
          <SkeletonCard style={{ marginTop: t.spacing.md }} />
        </View>
      </>
    );
  }

  const activeCount = stats?.active ?? 0;
  const totalCount = stats?.total ?? 0;
  const interviewCount = stats?.interviews ?? 0;
  const offerCount = stats?.offers ?? 0;
  const maxFunnel = Math.max(...funnel.map((f) => f.count), 1);

  const funnelColors: Record<string, string> = {
    Wishlist: '#9CA3AF',
    Researching: '#60A5FA',
    Applied: '#34D399',
    Interview: '#FBBF24',
    Offer: '#A78BFA',
    Accepted: '#10B981',
    Rejected: '#EF4444',
    Declined: '#F97316',
    Withdrawn: '#6B7280',
    Ghosted: '#D1D5DB',
    Pending: '#F59E0B',
  };

  const formatDate = (date: Date): string => {
    const d = new Date(date);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[d.getMonth()]} ${d.getDate()}`;
  };

  if (totalCount === 0 && !loading) {
    return (
      <>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome to JobTrack</Text>
            <Text style={styles.title}>Get Started</Text>
          </View>
        </View>
        <EmptyState
          icon="briefcase-outline"
          title="No Applications Yet"
          message="Start tracking your job search by adding your first application."
          actionTitle="Add Application"
          onAction={() => navigation.navigate('AddApplication')}
        />
      </>
    );
  }

  return (
    <>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Dashboard</Text>
          <Text style={styles.title}>Overview</Text>
        </View>
        <View style={styles.topActions}>
          <Pressable
            style={styles.iconButton}
            onPress={() => navigation.navigate('AddApplication')}
            accessibilityLabel="Add application"
            accessibilityRole="button"
          >
            <Icon name="plus" size={20} color={theme.colors.primary} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={theme.colors.primary} />
        }
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <StatisticCard title="Total" value={totalCount} icon="briefcase" color={theme.colors.primary} />
          </View>
          <View style={styles.statCard}>
            <StatisticCard title="Active" value={activeCount} icon="progress-check" color={theme.colors.info} />
          </View>
          <View style={styles.statCard}>
            <StatisticCard title="Interviews" value={interviewCount} icon="calendar-check" color={theme.colors.warning} />
          </View>
          <View style={styles.statCard}>
            <StatisticCard title="Offers" value={offerCount} icon="gift" color={theme.colors.success} />
          </View>
        </View>

        {funnel.length > 0 && (
          <View style={{ marginBottom: t.spacing.xxl }}>
            <Text style={styles.sectionTitle}>Application Funnel</Text>
            {funnel.slice(0, 6).map((entry) => (
              <View key={entry.status} style={styles.funnelBar}>
                <Text style={styles.funnelLabel} numberOfLines={1}>{entry.status}</Text>
                <View style={styles.funnelTrack}>
                  <View
                    style={[
                      styles.funnelFill,
                      {
                        width: `${(entry.count / maxFunnel) * 100}%` as unknown as number,
                        backgroundColor: funnelColors[entry.status] ?? theme.colors.primary,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.funnelCount}>{entry.count}</Text>
              </View>
            ))}
          </View>
        )}

        {upcoming.length > 0 && (
          <View style={{ marginBottom: t.spacing.xxl }}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Upcoming Interviews</Text>
            </View>
            {upcoming.slice(0, 3).map((interview) => (
              <Pressable
                key={interview.id}
                style={styles.eventCard}
                onPress={() => navigation.navigate('InterviewDetail', { interviewId: interview.id })}
              >
                <View style={[styles.eventIconContainer, { backgroundColor: theme.colors.warningLight }]}>
                  <Icon name="calendar-check" size={20} color={theme.colors.warning} />
                </View>
                <View style={styles.eventInfo}>
                  <Text style={styles.eventTitle}>{interview.type.replace('_', ' ')}</Text>
                  <Text style={styles.eventSubtitle}>
                    {formatDate(interview.date)} at {interview.time}
                  </Text>
                </View>
                <Icon name="chevron-right" size={20} color={theme.colors.textTertiary} />
              </Pressable>
            ))}
          </View>
        )}

        {incomplete.length > 0 && (
          <View style={{ marginBottom: t.spacing.xxl }}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Pending Tasks</Text>
            </View>
            {incomplete.slice(0, 3).map((task) => (
              <View key={task.id} style={styles.eventCard}>
                <View style={[styles.eventIconContainer, { backgroundColor: theme.colors.infoLight }]}>
                  <Icon name="checkbox-blank-circle-outline" size={20} color={theme.colors.info} />
                </View>
                <View style={styles.eventInfo}>
                  <Text style={styles.eventTitle}>{task.title}</Text>
                  {task.due_date && (
                    <Text style={styles.eventSubtitle}>Due {formatDate(task.due_date)}</Text>
                  )}
                </View>
                <PriorityBadge priority={task.priority} />
              </View>
            ))}
          </View>
        )}

        <View style={styles.quickActions}>
          <Pressable
            style={styles.quickAction}
            onPress={() => navigation.navigate('AddApplication')}
            accessibilityLabel="Add Application"
            accessibilityRole="button"
          >
            <View style={[styles.quickActionIcon, { backgroundColor: theme.colors.primaryLight + '30' }]}>
              <Icon name="plus" size={22} color={theme.colors.primary} />
            </View>
            <Text style={styles.quickActionText}>Add{'\n'}Application</Text>
          </Pressable>
          <Pressable
            style={styles.quickAction}
            onPress={() => navigation.navigate('AddInterview', {})}
            accessibilityLabel="Schedule Interview"
            accessibilityRole="button"
          >
            <View style={[styles.quickActionIcon, { backgroundColor: theme.colors.warningLight + '30' }]}>
              <Icon name="calendar-plus" size={22} color={theme.colors.warning} />
            </View>
            <Text style={styles.quickActionText}>Schedule{'\n'}Interview</Text>
          </Pressable>
          <Pressable
            style={styles.quickAction}
            onPress={() => navigation.navigate('AddTask', {})}
            accessibilityLabel="Add Task"
            accessibilityRole="button"
          >
            <View style={[styles.quickActionIcon, { backgroundColor: theme.colors.infoLight + '30' }]}>
              <Icon name="checkbox-marked-circle-plus" size={22} color={theme.colors.info} />
            </View>
            <Text style={styles.quickActionText}>Add{'\n'}Task</Text>
          </Pressable>
        </View>
      </ScrollView>
    </>
  );
};
