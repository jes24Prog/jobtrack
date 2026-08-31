import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TextInput,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemedStyles } from '@theme/styled';
import { Theme, useTheme } from '@theme/ThemeContext';
import { RootStackParamList } from '@navigation/types';
import { useInterviews } from '@hooks/useInterviews';
import { useApplications } from '@hooks/useApplications';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Interview } from '@types';
import {
  AppCard,
  EmptyState,
  ConfirmDialog,
  Icon,
  StatusBadge,
  AppButton,
} from '@components';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'InterviewDetail'>;

const INTERVIEW_CHECKLIST = [
  'Research the company',
  'Review the job description',
  'Prepare STAR stories',
  'Prepare questions to ask',
  'Test your equipment',
  'Dress appropriately',
  'Review your resume',
];

export const InterviewDetailScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { interviewId } = route.params;
  const { interviews, loadInterviews, deleteInterview, updateInterview } = useInterviews();
  const { applications, loadApplications } = useApplications();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  useEffect(() => {
    loadInterviews();
    loadApplications({ is_archived: false });
  }, []);

  const interview = interviews.find((i) => i.id === interviewId);
  const application = applications.find((a) => a.id === interview?.application_id);

  const handleDelete = useCallback(async () => {
    try {
      await deleteInterview(interviewId);
      navigation.goBack();
    } catch {
      // error handled by hook
    }
  }, [interviewId, deleteInterview, navigation]);

  const toggleCheck = useCallback((index: number) => {
    setCheckedItems((prev) => ({ ...prev, [index]: !prev[index] }));
  }, []);

  const formatDate = (date: Date): string => {
    const d = new Date(date);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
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
      content: {
        flex: 1,
        paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      heroSection: {
        marginBottom: t.spacing.xxl,
      } as ViewStyle,
      typeTitle: {
        fontSize: t.fontSize.xxxl,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text,
        textTransform: 'capitalize' as const,
      } as TextStyle,
      dateInfo: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        marginTop: t.spacing.sm,
        gap: t.spacing.sm,
      } as ViewStyle,
      dateText: {
        fontSize: t.fontSize.md,
        color: t.colors.textSecondary,
      } as TextStyle,
      detailRow: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        paddingVertical: t.spacing.md,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: t.colors.borderLight,
      } as ViewStyle,
      detailIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        backgroundColor: t.colors.borderLight,
        marginRight: t.spacing.md,
      } as ViewStyle,
      detailInfo: {
        flex: 1,
      } as ViewStyle,
      detailLabel: {
        fontSize: t.fontSize.xs,
        color: t.colors.textTertiary,
      } as TextStyle,
      detailValue: {
        fontSize: t.fontSize.md,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
        color: t.colors.text,
      } as TextStyle,
      sectionTitle: {
        fontSize: t.fontSize.xl,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text,
        marginBottom: t.spacing.md,
        marginTop: t.spacing.xxl,
      } as TextStyle,
      checklistItem: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        paddingVertical: t.spacing.md,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: t.colors.borderLight,
      } as ViewStyle,
      checkbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        marginRight: t.spacing.md,
      } as ViewStyle,
      checkboxChecked: {
        backgroundColor: t.colors.success,
        borderColor: t.colors.success,
      } as ViewStyle,
      checklistText: {
        fontSize: t.fontSize.md,
        color: t.colors.text,
        flex: 1,
      } as TextStyle,
      checklistTextDone: {
        textDecorationLine: 'line-through' as const,
        color: t.colors.textTertiary,
      } as TextStyle,
      notesCard: {
        marginTop: t.spacing.md,
      } as ViewStyle,
      notesText: {
        fontSize: t.fontSize.md,
        color: t.colors.text,
        lineHeight: 22,
      } as TextStyle,
      linkBtn: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        paddingVertical: t.spacing.md,
        paddingHorizontal: t.spacing.md,
        borderRadius: t.borderRadius.lg,
        borderWidth: 1,
        borderColor: t.colors.primary + '50',
        backgroundColor: t.colors.primary + '10',
        marginTop: t.spacing.lg,
      } as ViewStyle,
      linkText: {
        fontSize: t.fontSize.md,
        color: theme.colors.primary,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
        marginLeft: t.spacing.sm,
      } as TextStyle,
    });
  });

  if (!interview) {
    return (
      <View style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable style={styles.headerBtn} onPress={() => navigation.goBack()} accessibilityLabel="Go back">
            <Icon name="arrow-left" size={20} color={theme.colors.text} />
          </Pressable>
        </View>
        <EmptyState icon="calendar-remove" title="Interview Not Found" message="This interview could not be found." />
      </View>
    );
  }

  return (
    <View style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable style={styles.headerBtn} onPress={() => navigation.goBack()} accessibilityLabel="Go back">
          <Icon name="arrow-left" size={20} color={theme.colors.text} />
        </Pressable>
        <View style={styles.headerActions}>
          <Pressable style={styles.headerBtn} onPress={() => setShowDeleteDialog(true)} accessibilityLabel="Delete interview">
            <Icon name="delete" size={20} color={theme.colors.error} />
          </Pressable>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <Text style={styles.typeTitle}>{interview.type.replace('_', ' ')}</Text>
          <View style={styles.dateInfo}>
            <Icon name="calendar" size={18} color={theme.colors.primary} />
            <Text style={styles.dateText}>{formatDate(interview.date)}</Text>
            <Icon name="clock-outline" size={18} color={theme.colors.primary} />
            <Text style={styles.dateText}>{interview.time}</Text>
          </View>
          {interview.duration_minutes && (
            <View style={styles.dateInfo}>
              <Icon name="timer-sand" size={18} color={theme.colors.textTertiary} />
              <Text style={styles.dateText}>{interview.duration_minutes} minutes</Text>
            </View>
          )}
        </View>

        {interview.interviewer && (
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Icon name="account" size={20} color={theme.colors.textSecondary} />
            </View>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>Interviewer</Text>
              <Text style={styles.detailValue}>{interview.interviewer}</Text>
            </View>
          </View>
        )}

        {interview.location && (
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Icon name="map-marker" size={20} color={theme.colors.textSecondary} />
            </View>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>Location</Text>
              <Text style={styles.detailValue}>{interview.location}</Text>
            </View>
          </View>
        )}

        {interview.meeting_url && (
          <Pressable style={styles.linkBtn} onPress={() => {}}>
            <Icon name="link" size={20} color={theme.colors.primary} />
            <Text style={styles.linkText}>Open Meeting Link</Text>
          </Pressable>
        )}

        {application && (
          <Pressable
            style={styles.linkBtn}
            onPress={() => navigation.navigate('ApplicationDetail', { applicationId: application.id })}
          >
            <Icon name="briefcase" size={20} color={theme.colors.primary} />
            <Text style={styles.linkText}>{application.job_title}</Text>
          </Pressable>
        )}

        <Text style={styles.sectionTitle}>Preparation Checklist</Text>
        {INTERVIEW_CHECKLIST.map((item, index) => (
          <Pressable
            key={index}
            style={styles.checklistItem}
            onPress={() => toggleCheck(index)}
          >
            <View style={[styles.checkbox, checkedItems[index] && styles.checkboxChecked]}>
              {checkedItems[index] && <Icon name="check" size={14} color="#FFFFFF" />}
            </View>
            <Text style={[styles.checklistText, checkedItems[index] && styles.checklistTextDone]}>
              {item}
            </Text>
          </Pressable>
        ))}

        {interview.preparation_notes && (
          <>
            <Text style={styles.sectionTitle}>Preparation Notes</Text>
            <AppCard variant="outlined" padding={16} style={styles.notesCard}>
              <Text style={styles.notesText}>{interview.preparation_notes}</Text>
            </AppCard>
          </>
        )}

        {interview.notes && (
          <>
            <Text style={styles.sectionTitle}>Notes</Text>
            <AppCard variant="outlined" padding={16} style={styles.notesCard}>
              <Text style={styles.notesText}>{interview.notes}</Text>
            </AppCard>
          </>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};
