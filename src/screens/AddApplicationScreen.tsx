import React, { useState, useCallback, useEffect, useRef } from 'react';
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
import { RootStackParamList, ApplicationDraft } from '@navigation/types';
import { useApplications } from '@hooks/useApplications';
import { useCompanies } from '@hooks/useCompanies';
import { useTags } from '@hooks/useTags';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DEFAULT_SOURCES } from '@constants/sources';
import {
  AppInput,
  AppButton,
  AppDatePicker,
  SalaryInput,
  TagSelector,
  ConfirmDialog,
  Icon,
} from '@components';
import { Application } from '@types';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'AddApplication'>;

const STEPS = ['Company', 'Job Info', 'Details', 'Contact', 'Documents', 'Notes'];

interface FormData {
  company_id: string;
  job_title: string;
  job_description: string;
  job_url: string;
  job_type: Application['job_type'];
  remote_type: Application['remote_type'];
  location: string;
  salary_min: string;
  salary_max: string;
  currency: string;
  current_status: string;
  priority: Application['priority'];
  source: string;
  tags: string[];
  notes: string;
  applied_date: Date | null;
  deadline: Date | null;
}

const INITIAL_FORM: FormData = {
  company_id: '',
  job_title: '',
  job_description: '',
  job_url: '',
  job_type: 'full-time',
  remote_type: 'hybrid',
  location: '',
  salary_min: '',
  salary_max: '',
  currency: 'USD',
  current_status: 'Applied',
  priority: 'medium',
  source: '',
  tags: [],
  notes: '',
  applied_date: new Date(),
  deadline: null,
};

export const AddApplicationScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { createApplication } = useApplications();
  const { companies, loadCompanies, createCompany } = useCompanies();
  const { tags: allTags, loadTags } = useTags();

  const [step, setStep] = useState(route.params?.step ?? 0);
  const [form, setForm] = useState<FormData>(() => {
    if (route.params?.draftData) {
      const draft = route.params.draftData;
      return {
        ...INITIAL_FORM,
        ...draft,
        salary_min: draft.salary_min ? String(draft.salary_min) : '',
        salary_max: draft.salary_max ? String(draft.salary_max) : '',
      };
    }
    return INITIAL_FORM;
  });
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const draftTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    loadCompanies();
    loadTags();
  }, []);

  useEffect(() => {
    draftTimerRef.current = setInterval(() => {
      // draft auto-save handled by navigation params on unmount
    }, 10000);
    return () => {
      if (draftTimerRef.current) clearInterval(draftTimerRef.current);
    };
  }, []);

  const updateField = useCallback(<K extends keyof FormData>(key: K, value: FormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  }, []);

  const canProceed = (): boolean => {
    switch (step) {
      case 0:
        return form.company_id.length > 0 || form.job_title.length > 0;
      case 1:
        return form.job_title.trim().length > 0;
      case 2:
        return true;
      case 3:
        return true;
      case 4:
        return true;
      case 5:
        return true;
      default:
        return false;
    }
  };

  const handleNext = useCallback(() => {
    if (step < STEPS.length - 1) {
      setStep((prev) => prev + 1);
    }
  }, [step]);

  const handleBack = useCallback(() => {
    if (step > 0) {
      setStep((prev) => prev - 1);
    }
  }, [step]);

  const handleSubmit = useCallback(async () => {
    setSubmitting(true);
    try {
      let companyId = form.company_id;
      if (!companyId && form.job_title.trim()) {
        const existing = companies.find(
          (c) => c.name.toLowerCase() === form.job_title.split(' ')[0].toLowerCase(),
        );
        companyId = existing?.id ?? '';
      }

      await createApplication({
        company_id: companyId || null,
        job_title: form.job_title,
        job_description: form.job_description || null,
        job_url: form.job_url || null,
        job_type: form.job_type,
        employment_type: form.job_type === 'full-time' ? 'full-time' : form.job_type === 'part-time' ? 'part-time' : 'contract',
        remote_type: form.remote_type,
        location: form.location || null,
        salary_min: form.salary_min ? Number(form.salary_min) : null,
        salary_max: form.salary_max ? Number(form.salary_max) : null,
        currency: form.currency,
        posting_date: null,
        deadline: form.deadline,
        applied_date: form.applied_date,
        current_status: form.current_status,
        priority: form.priority,
        source: form.source,
        recruiter_id: null,
        contact_id: null,
        resume_id: null,
        cover_letter_id: null,
        tags: form.tags,
        notes: form.notes,
        is_favorite: false,
        is_archived: false,
      });
      navigation.goBack();
    } catch {
      Alert.alert('Error', 'Failed to create application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }, [form, companies, createApplication, navigation]);

  const styles = useThemedStyles((t: Theme) => {
    return StyleSheet.create({
      safeArea: {
        flex: 1,
        backgroundColor: t.colors.background,
      } as ViewStyle,
      header: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        justifyContent: 'space-between' as const,
        paddingTop: insets.top + t.spacing.sm,
        paddingBottom: t.spacing.md,
        paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      headerTitle: {
        fontSize: t.fontSize.xl,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text,
      } as TextStyle,
      headerBtn: {
        padding: t.spacing.sm,
      } as ViewStyle,
      stepIndicator: {
        flexDirection: 'row' as const,
        justifyContent: 'center' as const,
        alignItems: 'center' as const,
        paddingHorizontal: t.spacing.lg,
        marginBottom: t.spacing.xl,
        gap: t.spacing.xs,
      } as ViewStyle,
      stepDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: t.colors.border,
      } as ViewStyle,
      stepDotActive: {
        backgroundColor: t.colors.primary,
        width: 24,
      } as ViewStyle,
      stepDotCompleted: {
        backgroundColor: t.colors.success,
      } as ViewStyle,
      stepLabel: {
        fontSize: t.fontSize.sm,
        color: t.colors.textSecondary,
        textAlign: 'center' as const,
        marginBottom: t.spacing.lg,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
      } as TextStyle,
      content: {
        flex: 1,
        paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      sectionTitle: {
        fontSize: t.fontSize.xxl,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text,
        marginBottom: t.spacing.xs,
      } as TextStyle,
      sectionSubtitle: {
        fontSize: t.fontSize.md,
        color: t.colors.textSecondary,
        marginBottom: t.spacing.xxl,
      } as TextStyle,
      typeRow: {
        flexDirection: 'row' as const,
        flexWrap: 'wrap' as const,
        gap: t.spacing.sm,
        marginBottom: t.spacing.md,
      } as ViewStyle,
      typeChip: {
        paddingHorizontal: t.spacing.md,
        paddingVertical: t.spacing.sm,
        borderRadius: t.borderRadius.lg,
        borderWidth: 1.5,
        borderColor: t.colors.border,
        backgroundColor: t.colors.surface,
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
      footer: {
        flexDirection: 'row' as const,
        paddingHorizontal: t.spacing.lg,
        paddingVertical: t.spacing.lg,
        paddingBottom: insets.bottom + t.spacing.lg,
        gap: t.spacing.md,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: t.colors.borderLight,
      } as ViewStyle,
      footerBtn: {
        flex: 1,
      } as ViewStyle,
      companyItem: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        paddingVertical: t.spacing.md,
        paddingHorizontal: t.spacing.md,
        borderRadius: t.borderRadius.lg,
        borderWidth: 1.5,
        borderColor: t.colors.border,
        backgroundColor: t.colors.surface,
        marginBottom: t.spacing.sm,
      } as ViewStyle,
      companyItemSelected: {
        borderColor: t.colors.primary,
        backgroundColor: t.colors.primary + '10',
      } as ViewStyle,
      companyName: {
        fontSize: t.fontSize.md,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
        color: t.colors.text,
        flex: 1,
      } as TextStyle,
      sourceGrid: {
        flexDirection: 'row' as const,
        flexWrap: 'wrap' as const,
        gap: t.spacing.sm,
        marginBottom: t.spacing.md,
      } as ViewStyle,
    });
  });

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <View>
            <Text style={styles.sectionTitle}>Company</Text>
            <Text style={styles.sectionSubtitle}>Select or create the company you're applying to.</Text>
            <AppInput
              label="Job Title"
              value={form.job_title}
              onChangeText={(v) => updateField('job_title', v)}
              placeholder="e.g. Senior React Developer"
              leftIcon="briefcase-outline"
            />
            <Text style={{ fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, marginBottom: theme.spacing.sm, fontWeight: theme.fontWeight.medium as TextStyle['fontWeight'] }}>
              Select Company
            </Text>
            <ScrollView style={{ maxHeight: 200 }} showsVerticalScrollIndicator={false}>
              {companies.map((c) => (
                <Pressable
                  key={c.id}
                  style={[styles.companyItem, form.company_id === c.id && styles.companyItemSelected]}
                  onPress={() => updateField('company_id', c.id)}
                >
                  <Text style={styles.companyName}>{c.name}</Text>
                  {form.company_id === c.id && <Icon name="check-circle" size={20} color={theme.colors.primary} />}
                </Pressable>
              ))}
            </ScrollView>
          </View>
        );

      case 1:
        return (
          <View>
            <Text style={styles.sectionTitle}>Job Details</Text>
            <Text style={styles.sectionSubtitle}>Tell us about the position.</Text>
            <AppInput
              label="Job Title"
              value={form.job_title}
              onChangeText={(v) => updateField('job_title', v)}
              placeholder="e.g. Senior React Developer"
              leftIcon="briefcase-outline"
            />
            <AppInput
              label="Job URL"
              value={form.job_url}
              onChangeText={(v) => updateField('job_url', v)}
              placeholder="https://..."
              leftIcon="link"
              keyboardType="url"
            />
            <AppInput
              label="Location"
              value={form.location}
              onChangeText={(v) => updateField('location', v)}
              placeholder="e.g. San Francisco, CA"
              leftIcon="map-marker-outline"
            />
            <Text style={{ fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, marginBottom: theme.spacing.sm, fontWeight: theme.fontWeight.medium as TextStyle['fontWeight'] }}>
              Job Type
            </Text>
            <View style={styles.typeRow}>
              {(['full-time', 'part-time', 'contract', 'internship', 'freelance'] as const).map((t) => (
                <Pressable
                  key={t}
                  style={[styles.typeChip, form.job_type === t && styles.typeChipActive]}
                  onPress={() => updateField('job_type', t)}
                >
                  <Text style={[styles.typeChipText, form.job_type === t && styles.typeChipTextActive]}>
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </Text>
                </Pressable>
              ))}
            </View>
            <Text style={{ fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, marginBottom: theme.spacing.sm, fontWeight: theme.fontWeight.medium as TextStyle['fontWeight'] }}>
              Remote Type
            </Text>
            <View style={styles.typeRow}>
              {(['remote', 'hybrid', 'onsite'] as const).map((t) => (
                <Pressable
                  key={t}
                  style={[styles.typeChip, form.remote_type === t && styles.typeChipActive]}
                  onPress={() => updateField('remote_type', t)}
                >
                  <Text style={[styles.typeChipText, form.remote_type === t && styles.typeChipTextActive]}>
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </Text>
                </Pressable>
              ))}
            </View>
            <SalaryInput
              salaryMin={form.salary_min}
              salaryMax={form.salary_max}
              currency={form.currency}
              onMinChange={(v) => updateField('salary_min', v)}
              onMaxChange={(v) => updateField('salary_max', v)}
              onCurrencyChange={(v) => updateField('currency', v)}
            />
          </View>
        );

      case 2:
        return (
          <View>
            <Text style={styles.sectionTitle}>Application Details</Text>
            <Text style={styles.sectionSubtitle}>Status, priority, and source information.</Text>
            <AppDatePicker
              label="Applied Date"
              value={form.applied_date}
              onChange={(d) => updateField('applied_date', d)}
            />
            <AppDatePicker
              label="Deadline"
              value={form.deadline}
              onChange={(d) => updateField('deadline', d)}
            />
            <Text style={{ fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, marginBottom: theme.spacing.sm, fontWeight: theme.fontWeight.medium as TextStyle['fontWeight'] }}>
              Status
            </Text>
            <View style={styles.typeRow}>
              {(['Wishlist', 'Researching', 'Applied', 'Interview', 'Offer'] as const).map((s) => (
                <Pressable
                  key={s}
                  style={[styles.typeChip, form.current_status === s && styles.typeChipActive]}
                  onPress={() => updateField('current_status', s)}
                >
                  <Text style={[styles.typeChipText, form.current_status === s && styles.typeChipTextActive]}>
                    {s}
                  </Text>
                </Pressable>
              ))}
            </View>
            <Text style={{ fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, marginBottom: theme.spacing.sm, fontWeight: theme.fontWeight.medium as TextStyle['fontWeight'] }}>
              Priority
            </Text>
            <View style={styles.typeRow}>
              {(['low', 'medium', 'high', 'urgent'] as const).map((p) => (
                <Pressable
                  key={p}
                  style={[styles.typeChip, form.priority === p && styles.typeChipActive]}
                  onPress={() => updateField('priority', p)}
                >
                  <Text style={[styles.typeChipText, form.priority === p && styles.typeChipTextActive]}>
                    {p.charAt(0).toUpperCase() + p.slice(1)}
                  </Text>
                </Pressable>
              ))}
            </View>
            <Text style={{ fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, marginBottom: theme.spacing.sm, fontWeight: theme.fontWeight.medium as TextStyle['fontWeight'] }}>
              Source
            </Text>
            <View style={styles.sourceGrid}>
              {DEFAULT_SOURCES.slice(0, 12).map((s) => (
                <Pressable
                  key={s}
                  style={[styles.typeChip, form.source === s && styles.typeChipActive]}
                  onPress={() => updateField('source', s)}
                >
                  <Text style={[styles.typeChipText, form.source === s && styles.typeChipTextActive]}>
                    {s}
                  </Text>
                </Pressable>
              ))}
            </View>
            <TagSelector
              selectedTags={form.tags}
              availableTags={allTags.map((t) => t.name)}
              onAdd={(tag) => updateField('tags', [...form.tags, tag])}
              onRemove={(tag) => updateField('tags', form.tags.filter((t) => t !== tag))}
              onAddNew={(tag) => updateField('tags', [...form.tags, tag])}
            />
          </View>
        );

      case 3:
        return (
          <View>
            <Text style={styles.sectionTitle}>Contact</Text>
            <Text style={styles.sectionSubtitle}>Add recruiter or contact information. (Optional)</Text>
            <AppInput
              label="Recruiter Name"
              value={form.notes}
              onChangeText={(v) => updateField('notes', v)}
              placeholder="Name of recruiter or contact"
              leftIcon="account-outline"
            />
            <Text style={{ fontSize: theme.fontSize.sm, color: theme.colors.textTertiary, marginTop: theme.spacing.md, textAlign: 'center' as const }}>
              You can add more detailed contact information later from the application details.
            </Text>
          </View>
        );

      case 4:
        return (
          <View>
            <Text style={styles.sectionTitle}>Documents</Text>
            <Text style={styles.sectionSubtitle}>Attach your resume and cover letter. (Optional)</Text>
            <Pressable
              style={[styles.companyItem, { borderWidth: 2, borderStyle: 'dashed' as const }]}
              onPress={() => {}}
            >
              <Icon name="file-plus-outline" size={24} color={theme.colors.primary} />
              <Text style={[styles.companyName, { marginLeft: theme.spacing.md, color: theme.colors.primary }]}>
                Add Resume
              </Text>
            </Pressable>
            <Pressable
              style={[styles.companyItem, { borderWidth: 2, borderStyle: 'dashed' as const, marginTop: theme.spacing.sm }]}
              onPress={() => {}}
            >
              <Icon name="file-plus-outline" size={24} color={theme.colors.primary} />
              <Text style={[styles.companyName, { marginLeft: theme.spacing.md, color: theme.colors.primary }]}>
                Add Cover Letter
              </Text>
            </Pressable>
            <Text style={{ fontSize: theme.fontSize.sm, color: theme.colors.textTertiary, marginTop: theme.spacing.xl, textAlign: 'center' as const }}>
              You can also attach documents from the application details screen.
            </Text>
          </View>
        );

      case 5:
        return (
          <View>
            <Text style={styles.sectionTitle}>Notes</Text>
            <Text style={styles.sectionSubtitle}>Add any additional notes. (Optional)</Text>
            <AppInput
              label="Notes"
              value={form.notes}
              onChangeText={(v) => updateField('notes', v)}
              placeholder="Any notes about this application..."
              multiline
              numberOfLines={6}
            />
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <KeyboardAvoidingView style={styles.safeArea} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.header}>
        <Pressable onPress={() => setShowCancelDialog(true)} style={styles.headerBtn} accessibilityLabel="Cancel">
          <Icon name="close" size={24} color={theme.colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>New Application</Text>
        <View style={styles.headerBtn} />
      </View>

      <View style={styles.stepIndicator}>
        {STEPS.map((_, i) => (
          <View
            key={i}
            style={[
              styles.stepDot,
              i === step && styles.stepDotActive,
              i < step && styles.stepDotCompleted,
            ]}
          />
        ))}
      </View>
      <Text style={styles.stepLabel}>{STEPS[step]}</Text>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {renderStep()}
      </ScrollView>

      <View style={styles.footer}>
        {step > 0 && (
          <View style={styles.footerBtn}>
            <AppButton title="Back" onPress={handleBack} variant="secondary" fullWidth />
          </View>
        )}
        <View style={styles.footerBtn}>
          {step < STEPS.length - 1 ? (
            <AppButton title="Next" onPress={handleNext} variant="primary" fullWidth disabled={!canProceed()} />
          ) : (
            <AppButton
              title="Submit"
              onPress={handleSubmit}
              variant="primary"
              fullWidth
              loading={submitting}
              disabled={!canProceed()}
            />
          )}
        </View>
      </View>

      <ConfirmDialog
        visible={showCancelDialog}
        title="Cancel Application?"
        message="Your progress will be lost. Are you sure you want to cancel?"
        confirmText="Yes, Cancel"
        cancelText="Keep Editing"
        onConfirm={() => navigation.goBack()}
        onCancel={() => setShowCancelDialog(false)}
        variant="warning"
      />
    </KeyboardAvoidingView>
  );
};
