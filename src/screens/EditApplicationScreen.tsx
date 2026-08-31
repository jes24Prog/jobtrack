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
  LoadingOverlay,
} from '@components';
import { Application } from '@types';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'EditApplication'>;

export const EditApplicationScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { applicationId } = route.params;
  const { applications, loadApplications, updateApplication } = useApplications();
  const { companies, loadCompanies } = useCompanies();
  const { tags: allTags, loadTags } = useTags();

  const application = applications.find((a) => a.id === applicationId);

  const [jobTitle, setJobTitle] = useState('');
  const [jobUrl, setJobUrl] = useState('');
  const [location, setLocation] = useState('');
  const [jobType, setJobType] = useState<Application['job_type']>('full-time');
  const [remoteType, setRemoteType] = useState<Application['remote_type']>('hybrid');
  const [salaryMin, setSalaryMin] = useState('');
  const [salaryMax, setSalaryMax] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [currentStatus, setCurrentStatus] = useState('Applied');
  const [priority, setPriority] = useState<Application['priority']>('medium');
  const [source, setSource] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [appliedDate, setAppliedDate] = useState<Date | null>(null);
  const [deadline, setDeadline] = useState<Date | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [showCancel, setShowCancel] = useState(false);

  useEffect(() => {
    loadCompanies();
    loadTags();
    loadApplications();
  }, []);

  useEffect(() => {
    if (application) {
      setJobTitle(application.job_title);
      setJobUrl(application.job_url ?? '');
      setLocation(application.location ?? '');
      setJobType(application.job_type);
      setRemoteType(application.remote_type);
      setSalaryMin(application.salary_min ? String(application.salary_min) : '');
      setSalaryMax(application.salary_max ? String(application.salary_max) : '');
      setCurrency(application.currency);
      setCurrentStatus(application.current_status);
      setPriority(application.priority);
      setSource(application.source);
      setTags(application.tags);
      setNotes(application.notes);
      setAppliedDate(application.applied_date ? new Date(application.applied_date) : null);
      setDeadline(application.deadline ? new Date(application.deadline) : null);
    }
  }, [application]);

  const handleSubmit = useCallback(async () => {
    if (!jobTitle.trim()) {
      Alert.alert('Error', 'Job title is required.');
      return;
    }
    setSubmitting(true);
    try {
      await updateApplication(applicationId, {
        job_title: jobTitle,
        job_url: jobUrl || null,
        location: location || null,
        job_type: jobType,
        remote_type: remoteType,
        salary_min: salaryMin ? Number(salaryMin) : null,
        salary_max: salaryMax ? Number(salaryMax) : null,
        currency,
        current_status: currentStatus,
        priority,
        source,
        tags,
        notes,
        applied_date: appliedDate,
        deadline,
      });
      navigation.goBack();
    } catch {
      Alert.alert('Error', 'Failed to update application.');
    } finally {
      setSubmitting(false);
    }
  }, [applicationId, jobTitle, jobUrl, location, jobType, remoteType, salaryMin, salaryMax, currency, currentStatus, priority, source, tags, notes, appliedDate, deadline, updateApplication, navigation]);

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
      content: {
        flex: 1,
        paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      sectionTitle: {
        fontSize: t.fontSize.xxl,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text,
        marginBottom: t.spacing.xl,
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
      sourceGrid: {
        flexDirection: 'row' as const,
        flexWrap: 'wrap' as const,
        gap: t.spacing.sm,
        marginBottom: t.spacing.md,
      } as ViewStyle,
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
    });
  });

  if (!application) {
    return (
      <View style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()} style={styles.headerBtn}>
            <Icon name="arrow-left" size={24} color={theme.colors.text} />
          </Pressable>
          <Text style={styles.headerTitle}>Edit</Text>
          <View />
        </View>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: theme.colors.textSecondary }}>Application not found</Text>
        </View>
      </View>
    );
  }

  const labelStyle: TextStyle = { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, marginBottom: theme.spacing.sm, fontWeight: theme.fontWeight.medium as TextStyle['fontWeight'] };

  return (
    <KeyboardAvoidingView style={styles.safeArea} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.headerBtn} accessibilityLabel="Go back">
          <Icon name="arrow-left" size={24} color={theme.colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Edit Application</Text>
        <View />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <Text style={styles.sectionTitle}>Job Information</Text>
        <AppInput label="Job Title" value={jobTitle} onChangeText={setJobTitle} leftIcon="briefcase-outline" />
        <AppInput label="Job URL" value={jobUrl} onChangeText={setJobUrl} leftIcon="link" keyboardType="url" />
        <AppInput label="Location" value={location} onChangeText={setLocation} leftIcon="map-marker-outline" />

        <Text style={labelStyle}>Job Type</Text>
        <View style={styles.typeRow}>
          {(['full-time', 'part-time', 'contract', 'internship', 'freelance'] as const).map((t) => (
            <Pressable key={t} style={[styles.typeChip, jobType === t && styles.typeChipActive]} onPress={() => setJobType(t)}>
              <Text style={[styles.typeChipText, jobType === t && styles.typeChipTextActive]}>{t.charAt(0).toUpperCase() + t.slice(1)}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={labelStyle}>Remote Type</Text>
        <View style={styles.typeRow}>
          {(['remote', 'hybrid', 'onsite'] as const).map((t) => (
            <Pressable key={t} style={[styles.typeChip, remoteType === t && styles.typeChipActive]} onPress={() => setRemoteType(t)}>
              <Text style={[styles.typeChipText, remoteType === t && styles.typeChipTextActive]}>{t.charAt(0).toUpperCase() + t.slice(1)}</Text>
            </Pressable>
          ))}
        </View>

        <SalaryInput salaryMin={salaryMin} salaryMax={salaryMax} currency={currency} onMinChange={setSalaryMin} onMaxChange={setSalaryMax} onCurrencyChange={setCurrency} />

        <Text style={styles.sectionTitle}>Details</Text>
        <AppDatePicker label="Applied Date" value={appliedDate} onChange={setAppliedDate} />
        <AppDatePicker label="Deadline" value={deadline} onChange={setDeadline} />

        <Text style={labelStyle}>Status</Text>
        <View style={styles.typeRow}>
          {(['Wishlist', 'Researching', 'Applied', 'Interview', 'Offer', 'Accepted', 'Rejected'] as const).map((s) => (
            <Pressable key={s} style={[styles.typeChip, currentStatus === s && styles.typeChipActive]} onPress={() => setCurrentStatus(s)}>
              <Text style={[styles.typeChipText, currentStatus === s && styles.typeChipTextActive]}>{s}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={labelStyle}>Priority</Text>
        <View style={styles.typeRow}>
          {(['low', 'medium', 'high', 'urgent'] as const).map((p) => (
            <Pressable key={p} style={[styles.typeChip, priority === p && styles.typeChipActive]} onPress={() => setPriority(p)}>
              <Text style={[styles.typeChipText, priority === p && styles.typeChipTextActive]}>{p.charAt(0).toUpperCase() + p.slice(1)}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={labelStyle}>Source</Text>
        <View style={styles.sourceGrid}>
          {DEFAULT_SOURCES.slice(0, 12).map((s) => (
            <Pressable key={s} style={[styles.typeChip, source === s && styles.typeChipActive]} onPress={() => setSource(s)}>
              <Text style={[styles.typeChipText, source === s && styles.typeChipTextActive]}>{s}</Text>
            </Pressable>
          ))}
        </View>

        <TagSelector
          selectedTags={tags}
          availableTags={allTags.map((t) => t.name)}
          onAdd={(tag) => setTags((prev) => [...prev, tag])}
          onRemove={(tag) => setTags((prev) => prev.filter((t) => t !== tag))}
          onAddNew={(tag) => setTags((prev) => [...prev, tag])}
        />

        <AppInput label="Notes" value={notes} onChangeText={setNotes} multiline numberOfLines={4} />
        <View style={{ height: 40 }} />
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.footerBtn}>
          <AppButton title="Cancel" onPress={() => navigation.goBack()} variant="secondary" fullWidth />
        </View>
        <View style={styles.footerBtn}>
          <AppButton title="Save" onPress={handleSubmit} variant="primary" fullWidth loading={submitting} />
        </View>
      </View>

      <LoadingOverlay visible={submitting} message="Saving..." />
    </KeyboardAvoidingView>
  );
};
