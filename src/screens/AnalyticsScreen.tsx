import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemedStyles } from '@theme/styled';
import { Theme, useTheme } from '@theme/ThemeContext';
import { AnalyticsStackParamList } from '@navigation/types';
import { useApplications } from '@hooks/useApplications';
import { useInterviews } from '@hooks/useInterviews';
import { useOffers } from '@hooks/useOffers';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatisticCard, AppCard, ProgressCard, Icon } from '@components';

type Nav = NativeStackNavigationProp<AnalyticsStackParamList, 'AnalyticsMain'>;

export const AnalyticsScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { stats, funnel, loadStats, loadFunnel, applications, loadApplications } = useApplications();
  const { interviews, loadInterviews } = useInterviews();
  const { offers, loadOffers } = useOffers();

  useEffect(() => {
    loadStats();
    loadFunnel();
    loadApplications({ is_archived: false });
    loadInterviews();
    loadOffers();
  }, []);

  const sourceBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    applications.forEach((a) => {
      const src = a.source || 'Unknown';
      counts[src] = (counts[src] ?? 0) + 1;
    });
    return Object.entries(counts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 8);
  }, [applications]);

  const salaryAnalysis = useMemo(() => {
    const salaries = applications.filter((a) => a.salary_min || a.salary_max);
    if (salaries.length === 0) return null;
    const avg = salaries.reduce((sum, a) => {
      const min = a.salary_min ?? 0;
      const max = a.salary_max ?? min;
      return sum + (min + max) / 2;
    }, 0) / salaries.length;
    const maxSalary = Math.max(...salaries.map((a) => a.salary_max ?? a.salary_min ?? 0));
    const minSalary = Math.min(...salaries.map((a) => a.salary_min ?? a.salary_max ?? 0));
    return { avg: Math.round(avg), max: maxSalary, min: minSalary, count: salaries.length };
  }, [applications]);

  const companyBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    applications.forEach((a) => {
      counts[a.company_id ?? 'Unknown'] = (counts[a.company_id ?? 'Unknown'] ?? 0) + 1;
    });
    return Object.entries(counts).sort(([, a], [, b]) => b - a).slice(0, 5);
  }, [applications]);

  const weeklyApps = useMemo(() => {
    const now = new Date();
    const weeks: number[] = [];
    for (let i = 7; i >= 0; i--) {
      const start = new Date(now);
      start.setDate(start.getDate() - (i * 7));
      const end = new Date(start);
      end.setDate(end.getDate() + 7);
      const count = applications.filter((a) => {
        const d = new Date(a.created_at);
        return d >= start && d < end;
      }).length;
      weeks.push(count);
    }
    return weeks;
  }, [applications]);

  const maxWeek = Math.max(...weeklyApps, 1);

  const healthScore = useMemo(() => {
    if (!stats) return 0;
    const total = stats.total;
    if (total === 0) return 0;
    const activeRate = (stats.active / total) * 100;
    const interviewRate = total > 0 ? (stats.interviews / total) * 100 : 0;
    return Math.min(100, Math.round(activeRate * 0.5 + interviewRate * 0.5));
  }, [stats]);

  const formatSalary = (n: number): string => {
    if (n >= 1000) return `$${(n / 1000).toFixed(0)}k`;
    return `$${n}`;
  };

  const styles = useThemedStyles((t: Theme) => {
    return StyleSheet.create({
      safeArea: {
        flex: 1,
        backgroundColor: t.colors.background,
      } as ViewStyle,
      header: {
        flexDirection: 'row' as const,
        justifyContent: 'space-between' as const,
        alignItems: 'center' as const,
        paddingTop: insets.top + t.spacing.md,
        paddingBottom: t.spacing.xl,
        paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      headerTitle: {
        fontSize: t.fontSize.xxxxl,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text,
      } as TextStyle,
      scrollContent: {
        paddingHorizontal: t.spacing.lg,
        paddingBottom: t.spacing.xxxxl,
      } as ViewStyle,
      sectionTitle: {
        fontSize: t.fontSize.xl,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text,
        marginBottom: t.spacing.md,
        marginTop: t.spacing.xxl,
      } as TextStyle,
      statsGrid: {
        flexDirection: 'row' as const,
        flexWrap: 'wrap' as const,
        gap: t.spacing.md,
      } as ViewStyle,
      statCard: {
        flex: 1,
        minWidth: '47%' as unknown as number,
      } as ViewStyle,
      barChart: {
        flexDirection: 'row' as const,
        alignItems: 'flex-end' as const,
        justifyContent: 'space-between' as const,
        height: 120,
        paddingVertical: t.spacing.sm,
      } as ViewStyle,
      barWrapper: {
        flex: 1,
        alignItems: 'center' as const,
      } as ViewStyle,
      bar: {
        width: 20,
        borderRadius: t.borderRadius.sm,
        backgroundColor: t.colors.primary,
        minHeight: 4,
      } as ViewStyle,
      barLabel: {
        fontSize: t.fontSize.xs,
        color: t.colors.textTertiary,
        marginTop: t.spacing.xs,
      } as TextStyle,
      sourceRow: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        paddingVertical: t.spacing.md,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: t.colors.borderLight,
      } as ViewStyle,
      sourceLabel: {
        flex: 1,
        fontSize: t.fontSize.md,
        color: t.colors.text,
      } as TextStyle,
      sourceBar: {
        width: 100,
        height: 8,
        backgroundColor: t.colors.borderLight,
        borderRadius: t.borderRadius.full,
        overflow: 'hidden' as const,
        marginRight: t.spacing.md,
      } as ViewStyle,
      sourceBarFill: {
        height: '100%' as unknown as number,
        borderRadius: t.borderRadius.full,
        backgroundColor: t.colors.primary,
      } as ViewStyle,
      sourceCount: {
        fontSize: t.fontSize.sm,
        fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'],
        color: t.colors.textSecondary,
        width: 30,
        textAlign: 'right' as const,
      } as TextStyle,
      funnelRow: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        marginBottom: t.spacing.md,
      } as ViewStyle,
      funnelLabel: {
        width: 90,
        fontSize: t.fontSize.sm,
        color: t.colors.textSecondary,
      } as TextStyle,
      funnelTrack: {
        flex: 1,
        height: 10,
        backgroundColor: t.colors.borderLight,
        borderRadius: t.borderRadius.full,
        overflow: 'hidden' as const,
        marginRight: t.spacing.sm,
      } as ViewStyle,
      funnelFill: {
        height: '100%' as unknown as number,
        borderRadius: t.borderRadius.full,
      } as ViewStyle,
      funnelCount: {
        width: 28,
        fontSize: t.fontSize.sm,
        fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'],
        color: t.colors.text,
        textAlign: 'right' as const,
      } as TextStyle,
      healthContainer: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        paddingVertical: t.spacing.xxl,
      } as ViewStyle,
      healthCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 8,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
      } as ViewStyle,
      healthValue: {
        fontSize: t.fontSize.xxxl,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
      } as TextStyle,
      healthLabel: {
        fontSize: t.fontSize.xs,
        color: t.colors.textSecondary,
        marginTop: t.spacing.xs,
      } as TextStyle,
    });
  });

  const funnelColors: Record<string, string> = {
    Wishlist: '#9CA3AF', Researching: '#60A5FA', Applied: '#34D399',
    Interview: '#FBBF24', Offer: '#A78BFA', Accepted: '#10B981',
    Rejected: '#EF4444', Declined: '#F97316', Withdrawn: '#6B7280',
  };

  const weekLabels = ['W-8', 'W-7', 'W-6', 'W-5', 'W-4', 'W-3', 'W-2', 'W-1'];
  const healthColor = healthScore >= 70 ? theme.colors.success : healthScore >= 40 ? theme.colors.warning : theme.colors.error;
  const maxSource = sourceBreakdown.length > 0 ? sourceBreakdown[0][1] : 1;

  return (
    <View style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Analytics</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <StatisticCard title="Total Apps" value={stats?.total ?? 0} icon="briefcase" color={theme.colors.primary} />
          </View>
          <View style={styles.statCard}>
            <StatisticCard title="This Month" value={stats?.this_month ?? 0} icon="calendar-month" color={theme.colors.secondary} />
          </View>
          <View style={styles.statCard}>
            <StatisticCard title="Interviews" value={stats?.interviews ?? 0} icon="calendar-check" color={theme.colors.warning} />
          </View>
          <View style={styles.statCard}>
            <StatisticCard title="Offers" value={stats?.offers ?? 0} icon="gift" color={theme.colors.success} />
          </View>
        </View>

        {funnel.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Application Funnel</Text>
            <AppCard variant="outlined" padding={16}>
              {funnel.map((entry) => {
                const maxCount = Math.max(...funnel.map((f) => f.count), 1);
                return (
                  <View key={entry.status} style={styles.funnelRow}>
                    <Text style={styles.funnelLabel} numberOfLines={1}>{entry.status}</Text>
                    <View style={styles.funnelTrack}>
                      <View
                        style={[
                          styles.funnelFill,
                          {
                            width: `${(entry.count / maxCount) * 100}%` as unknown as number,
                            backgroundColor: funnelColors[entry.status] ?? theme.colors.primary,
                          },
                        ]}
                      />
                    </View>
                    <Text style={styles.funnelCount}>{entry.count}</Text>
                  </View>
                );
              })}
            </AppCard>
          </>
        )}

        <Text style={styles.sectionTitle}>Applications Per Week</Text>
        <AppCard variant="outlined" padding={16}>
          <View style={styles.barChart}>
            {weeklyApps.map((count, idx) => (
              <View key={idx} style={styles.barWrapper}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: Math.max((count / maxWeek) * 100, 4),
                      backgroundColor: idx === weeklyApps.length - 1 ? theme.colors.primary : theme.colors.primaryLight,
                    },
                  ]}
                />
                <Text style={styles.barLabel}>{weekLabels[idx]}</Text>
              </View>
            ))}
          </View>
        </AppCard>

        {sourceBreakdown.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Source Analysis</Text>
            <AppCard variant="outlined" padding={16}>
              {sourceBreakdown.map(([source, count]) => (
                <View key={source} style={styles.sourceRow}>
                  <Text style={styles.sourceLabel} numberOfLines={1}>{source}</Text>
                  <View style={styles.sourceBar}>
                    <View style={[styles.sourceBarFill, { width: `${(count / maxSource) * 100}%` as unknown as number }]} />
                  </View>
                  <Text style={styles.sourceCount}>{count}</Text>
                </View>
              ))}
            </AppCard>
          </>
        )}

        {salaryAnalysis && (
          <>
            <Text style={styles.sectionTitle}>Salary Analysis</Text>
            <AppCard variant="outlined" padding={16}>
              <View style={{ flexDirection: 'row' as const, justifyContent: 'space-around' as const }}>
                <View style={{ alignItems: 'center' as const }}>
                  <Text style={{ fontSize: theme.fontSize.xs, color: theme.colors.textTertiary }}>Min</Text>
                  <Text style={{ fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.bold as TextStyle['fontWeight'], color: theme.colors.text }}>
                    {formatSalary(salaryAnalysis.min)}
                  </Text>
                </View>
                <View style={{ alignItems: 'center' as const }}>
                  <Text style={{ fontSize: theme.fontSize.xs, color: theme.colors.textTertiary }}>Average</Text>
                  <Text style={{ fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.bold as TextStyle['fontWeight'], color: theme.colors.primary }}>
                    {formatSalary(salaryAnalysis.avg)}
                  </Text>
                </View>
                <View style={{ alignItems: 'center' as const }}>
                  <Text style={{ fontSize: theme.fontSize.xs, color: theme.colors.textTertiary }}>Max</Text>
                  <Text style={{ fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.bold as TextStyle['fontWeight'], color: theme.colors.text }}>
                    {formatSalary(salaryAnalysis.max)}
                  </Text>
                </View>
              </View>
              <Text style={{ fontSize: theme.fontSize.xs, color: theme.colors.textTertiary, textAlign: 'center' as const, marginTop: theme.spacing.md }}>
                Based on {salaryAnalysis.count} applications with salary data
              </Text>
            </AppCard>
          </>
        )}

        <Text style={styles.sectionTitle}>Search Health</Text>
        <AppCard variant="outlined" padding={16}>
          <View style={styles.healthContainer}>
            <View>
              <View style={[styles.healthCircle, { borderColor: healthColor }]}>
                <Text style={[styles.healthValue, { color: healthColor }]}>{healthScore}</Text>
              </View>
              <Text style={[styles.healthLabel, { textAlign: 'center' as const }]}>Health Score</Text>
            </View>
          </View>
          <ProgressCard title="Interview Rate" current={stats?.interviews ?? 0} target={Math.max(stats?.total ?? 1, 1)} color={theme.colors.warning} />
        </AppCard>

        <Pressable
          onPress={() => navigation.navigate('Goals')}
          style={{ marginTop: theme.spacing.lg, alignItems: 'center' as const, paddingVertical: theme.spacing.md }}
        >
          <Text style={{ color: theme.colors.primary, fontWeight: theme.fontWeight.semibold as TextStyle['fontWeight'], fontSize: theme.fontSize.md }}>
            View Goals →
          </Text>
        </Pressable>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};
