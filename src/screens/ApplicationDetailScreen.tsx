import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Share,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemedStyles } from '@theme/styled';
import { Theme, useTheme } from '@theme/ThemeContext';
import { RootStackParamList } from '@navigation/types';
import { useApplications } from '@hooks/useApplications';
import { useInterviews } from '@hooks/useInterviews';
import { useTasks } from '@hooks/useTasks';
import { useNotes } from '@hooks/useNotes';
import { useDocuments } from '@hooks/useDocuments';
import { useCompanies } from '@hooks/useCompanies';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Application } from '@types';
import {
  CompanyAvatar,
  StatusBadge,
  PriorityBadge,
  Timeline,
  AppCard,
  EmptyState,
  ConfirmDialog,
  SkeletonCard,
  Icon,
  Divider,
} from '@components';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'ApplicationDetail'>;

export const ApplicationDetailScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { applicationId } = route.params;
  const { applications, loadApplications, deleteApplication, toggleFavorite, archiveApplication } = useApplications();
  const { interviews, loadInterviews } = useInterviews();
  const { tasks, loadTasks } = useTasks();
  const { notes, loadByApplication } = useNotes();
  const { documents, loadByApplication: loadDocs } = useDocuments();
  const { companies, loadCompanies } = useCompanies();

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [loading, setLoading] = useState(true);

  const application = applications.find((a) => a.id === applicationId);
  const company = companies.find((c) => c.id === application?.company_id);

  useEffect(() => {
    loadData();
  }, [applicationId]);

  const loadData = useCallback(async () => {
    setLoading(true);
    await Promise.all([
      loadApplications(),
      loadInterviews(),
      loadTasks(),
      loadByApplication(applicationId),
      loadDocs(applicationId),
      loadCompanies(),
    ]);
    setLoading(false);
  }, [applicationId, loadApplications, loadInterviews, loadTasks, loadByApplication, loadDocs, loadCompanies]);

  const handleDelete = useCallback(async () => {
    try {
      await deleteApplication(applicationId);
      navigation.goBack();
    } catch {
      // error handled by hook
    }
  }, [applicationId, deleteApplication, navigation]);

  const handleShare = useCallback(async () => {
    if (!application) return;
    const text = `${application.job_title} at ${company?.name ?? 'Unknown'}\nStatus: ${application.current_status}\nLocation: ${application.location ?? 'N/A'}`;
    try {
      await Share.share({ message: text });
    } catch {
      // share cancelled
    }
  }, [application, company]);

  const handleFavorite = useCallback(() => {
    toggleFavorite(applicationId);
  }, [applicationId, toggleFavorite]);

  const formatDate = (date: Date | null): string => {
    if (!date) return 'N/A';
    const d = new Date(date);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  };

  const formatSalary = (min: number | null, max: number | null, currency: string): string => {
    if (!min && !max) return 'Not specified';
    const fmt = (n: number) => n >= 1000 ? `${(n / 1000).toFixed(0)}k` : `${n}`;
    if (min && max) return `${fmt(min)} - ${fmt(max)} ${currency}`;
    if (min) return `From ${fmt(min)} ${currency}`;
    return `Up to ${fmt(max!)} ${currency}`;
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
        paddingTop: insets.top + t.spacing.sm,
        paddingBottom: t.spacing.md,
        paddingHorizontal: t.spacing.lg,
        backgroundColor: t.colors.background,
      } as ViewStyle,
      headerActions: {
        flexDirection: 'row' as const,
        gap: t.spacing.sm,
      } as ViewStyle,
      headerBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        backgroundColor: t.colors.surface,
        borderWidth: 1,
        borderColor: t.colors.border,
      } as ViewStyle,
      heroSection: {
        paddingHorizontal: t.spacing.lg,
        paddingBottom: t.spacing.xl,
      } as ViewStyle,
      heroRow: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
      } as ViewStyle,
      heroInfo: {
        flex: 1,
        marginLeft: t.spacing.md,
      } as ViewStyle,
      jobTitle: {
        fontSize: t.fontSize.xxl,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text,
      } as TextStyle,
      companyName: {
        fontSize: t.fontSize.md,
        color: t.colors.textSecondary,
        marginTop: t.spacing.xs,
      } as TextStyle,
      locationRow: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        marginTop: t.spacing.xs,
      } as ViewStyle,
      locationText: {
        fontSize: t.fontSize.sm,
        color: t.colors.textTertiary,
        marginLeft: t.spacing.xs,
      } as TextStyle,
      badgesRow: {
        flexDirection: 'row' as const,
        flexWrap: 'wrap' as const,
        gap: t.spacing.sm,
        marginTop: t.spacing.md,
      } as ViewStyle,
      section: {
        paddingHorizontal: t.spacing.lg,
        marginBottom: t.spacing.xxl,
      } as ViewStyle,
      sectionTitle: {
        fontSize: t.fontSize.lg,
        fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'],
        color: t.colors.text,
        marginBottom: t.spacing.md,
      } as TextStyle,
      infoGrid: {
        flexDirection: 'row' as const,
        flexWrap: 'wrap' as const,
        gap: t.spacing.md,
      } as ViewStyle,
      infoItem: {
        width: '47%' as unknown as number,
      } as ViewStyle,
      infoLabel: {
        fontSize: t.fontSize.xs,
        color: t.colors.textTertiary,
        marginBottom: t.spacing.xs,
      } as TextStyle,
      infoValue: {
        fontSize: t.fontSize.md,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
        color: t.colors.text,
      } as TextStyle,
      itemRow: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        paddingVertical: t.spacing.md,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: t.colors.borderLight,
      } as ViewStyle,
      itemIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        marginRight: t.spacing.md,
      } as ViewStyle,
      itemInfo: {
        flex: 1,
      } as ViewStyle,
      itemTitle: {
        fontSize: t.fontSize.md,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
        color: t.colors.text,
      } as TextStyle,
      itemSubtitle: {
        fontSize: t.fontSize.sm,
        color: t.colors.textSecondary,
        marginTop: 2,
      } as TextStyle,
      noteCard: {
        marginBottom: t.spacing.sm,
      } as ViewStyle,
      noteCategory: {
        fontSize: t.fontSize.xs,
        color: t.colors.primary,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
        marginBottom: t.spacing.xs,
      } as TextStyle,
      noteContent: {
        fontSize: t.fontSize.md,
        color: t.colors.text,
        lineHeight: 22,
      } as TextStyle,
      loadingContainer: {
        flex: 1,
        paddingHorizontal: t.spacing.lg,
        paddingTop: t.spacing.xxxxl,
      } as ViewStyle,
    });
  });

  if (loading) {
    return (
      <View style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable style={styles.headerBtn} onPress={() => navigation.goBack()} accessibilityLabel="Go back">
            <Icon name="arrow-left" size={20} color={theme.colors.text} />
          </Pressable>
        </View>
        <View style={styles.loadingContainer}>
          <SkeletonCard />
          <SkeletonCard style={{ marginTop: theme.spacing.md }} />
          <SkeletonCard style={{ marginTop: theme.spacing.md }} />
        </View>
      </View>
    );
  }

  if (!application) {
    return (
      <View style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable style={styles.headerBtn} onPress={() => navigation.goBack()} accessibilityLabel="Go back">
            <Icon name="arrow-left" size={20} color={theme.colors.text} />
          </Pressable>
        </View>
        <EmptyState icon="alert-circle-outline" title="Not Found" message="Application could not be found." />
      </View>
    );
  }

  const appInterviews = interviews.filter((i) => i.application_id === applicationId);
  const appTasks = tasks.filter((t) => t.application_id === applicationId);
  const appNotes = notes.filter((n) => n.application_id === applicationId);
  const appDocs = documents.filter((d) => d.application_id === applicationId);

  const timelineEvents = [
    {
      id: 'created',
      title: 'Application Created',
      subtitle: `Applied for ${application.job_title}`,
      date: formatDate(application.created_at),
      icon: 'plus-circle',
      color: theme.colors.success,
    },
    ...(application.applied_date
      ? [
          {
            id: 'applied',
            title: 'Applied',
            date: formatDate(application.applied_date),
            icon: 'send',
            color: theme.colors.info,
          },
        ]
      : []),
    ...appInterviews.map((int) => ({
      id: int.id,
      title: `Interview: ${int.type.replace('_', ' ')}`,
      subtitle: int.interviewer ?? undefined,
      date: formatDate(int.date),
      icon: 'calendar-check',
      color: theme.colors.warning,
    })),
  ];

  return (
    <View style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable style={styles.headerBtn} onPress={() => navigation.goBack()} accessibilityLabel="Go back">
          <Icon name="arrow-left" size={20} color={theme.colors.text} />
        </Pressable>
        <View style={styles.headerActions}>
          <Pressable style={styles.headerBtn} onPress={handleFavorite} accessibilityLabel="Toggle favorite">
            <Icon
              name={application.is_favorite ? 'star' : 'star-outline'}
              size={20}
              color={application.is_favorite ? theme.colors.warning : theme.colors.textSecondary}
            />
          </Pressable>
          <Pressable style={styles.headerBtn} onPress={handleShare} accessibilityLabel="Share">
            <Icon name="share-variant" size={20} color={theme.colors.textSecondary} />
          </Pressable>
          <Pressable
            style={styles.headerBtn}
            onPress={() => navigation.navigate('EditApplication', { applicationId })}
            accessibilityLabel="Edit"
          >
            <Icon name="pencil" size={20} color={theme.colors.textSecondary} />
          </Pressable>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.heroSection}>
          <View style={styles.heroRow}>
            <CompanyAvatar name={company?.name ?? 'Unknown'} logo_uri={company?.logo_uri ?? null} size="lg" />
            <View style={styles.heroInfo}>
              <Text style={styles.jobTitle}>{application.job_title}</Text>
              <Text style={styles.companyName}>{company?.name ?? 'Unknown Company'}</Text>
              {application.location && (
                <View style={styles.locationRow}>
                  <Icon name="map-marker-outline" size={14} color={theme.colors.textTertiary} />
                  <Text style={styles.locationText}>{application.location}</Text>
                </View>
              )}
            </View>
          </View>
          <View style={styles.badgesRow}>
            <StatusBadge status={application.current_status} color={theme.colors.primary} size="md" />
            <PriorityBadge priority={application.priority} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Job Information</Text>
          <AppCard variant="outlined" padding={16}>
            <View style={styles.infoGrid}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Job Type</Text>
                <Text style={styles.infoValue}>{application.job_type}</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Remote</Text>
                <Text style={styles.infoValue}>{application.remote_type}</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Salary</Text>
                <Text style={styles.infoValue}>
                  {formatSalary(application.salary_min, application.salary_max, application.currency)}
                </Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Source</Text>
                <Text style={styles.infoValue}>{application.source || 'N/A'}</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Applied</Text>
                <Text style={styles.infoValue}>{formatDate(application.applied_date)}</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Deadline</Text>
                <Text style={styles.infoValue}>{formatDate(application.deadline)}</Text>
              </View>
            </View>
          </AppCard>
        </View>

        {timelineEvents.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Timeline</Text>
            <Timeline events={timelineEvents} />
          </View>
        )}

        {appInterviews.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Upcoming Interviews</Text>
            {appInterviews.slice(0, 3).map((int) => (
              <Pressable
                key={int.id}
                style={styles.itemRow}
                onPress={() => navigation.navigate('InterviewDetail', { interviewId: int.id })}
              >
                <View style={[styles.itemIcon, { backgroundColor: theme.colors.warningLight }]}>
                  <Icon name="calendar-check" size={18} color={theme.colors.warning} />
                </View>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemTitle}>{int.type.replace('_', ' ')}</Text>
                  <Text style={styles.itemSubtitle}>
                    {formatDate(int.date)} at {int.time}
                  </Text>
                </View>
                <Icon name="chevron-right" size={18} color={theme.colors.textTertiary} />
              </Pressable>
            ))}
          </View>
        )}

        {appTasks.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tasks</Text>
            {appTasks.slice(0, 5).map((task) => (
              <View key={task.id} style={styles.itemRow}>
                <View style={[styles.itemIcon, { backgroundColor: theme.colors.infoLight }]}>
                  <Icon
                    name={task.is_completed ? 'check-circle' : 'checkbox-blank-circle-outline'}
                    size={18}
                    color={task.is_completed ? theme.colors.success : theme.colors.info}
                  />
                </View>
                <View style={styles.itemInfo}>
                  <Text
                    style={[
                      styles.itemTitle,
                      task.is_completed && { textDecorationLine: 'line-through', color: theme.colors.textTertiary },
                    ]}
                  >
                    {task.title}
                  </Text>
                  {task.due_date && (
                    <Text style={styles.itemSubtitle}>Due {formatDate(task.due_date)}</Text>
                  )}
                </View>
              </View>
            ))}
          </View>
        )}

        {appNotes.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Notes</Text>
            {appNotes.slice(0, 5).map((note) => (
              <AppCard key={note.id} variant="outlined" padding={12} style={styles.noteCard}>
                <Text style={styles.noteCategory}>{note.category.replace('_', ' ')}</Text>
                <Text style={styles.noteContent} numberOfLines={3}>{note.content}</Text>
              </AppCard>
            ))}
          </View>
        )}

        {appDocs.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Documents</Text>
            {appDocs.map((doc) => (
              <View key={doc.id} style={styles.itemRow}>
                <View style={[styles.itemIcon, { backgroundColor: theme.colors.primaryLight + '30' }]}>
                  <Icon name="file-document" size={18} color={theme.colors.primary} />
                </View>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemTitle}>{doc.name}</Text>
                  <Text style={styles.itemSubtitle}>{doc.type}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        <View style={styles.section}>
          <Pressable
            style={[styles.headerBtn, { backgroundColor: theme.colors.errorLight, width: '100%', height: 44, borderRadius: theme.borderRadius.lg, justifyContent: 'center', flexDirection: 'row' as const, gap: theme.spacing.sm }]}
            onPress={() => setShowDeleteDialog(true)}
            accessibilityLabel="Delete application"
            accessibilityRole="button"
          >
            <Icon name="delete" size={18} color={theme.colors.error} />
            <Text style={{ color: theme.colors.error, fontWeight: theme.fontWeight.semibold as TextStyle['fontWeight'], fontSize: theme.fontSize.md }}>Delete Application</Text>
          </Pressable>
        </View>
      </ScrollView>

      <ConfirmDialog
        visible={showDeleteDialog}
        title="Delete Application"
        message="Are you sure you want to delete this application? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteDialog(false)}
        variant="danger"
      />
    </View>
  );
};
