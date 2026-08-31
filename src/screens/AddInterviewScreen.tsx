import React, { useState, useCallback, useRef } from 'react';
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
import { useInterviews } from '@hooks/useInterviews';
import { useApplications } from '@hooks/useApplications';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppInput, AppButton, AppDatePicker, Icon, LoadingOverlay } from '@components';
import { Interview } from '@types';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'AddInterview'>;

export const AddInterviewScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { createInterview } = useInterviews();
  const { applications, loadApplications } = useApplications();

  const [type, setType] = useState<Interview['type']>('technical');
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState('10:00');
  const [duration, setDuration] = useState('60');
  const [interviewer, setInterviewer] = useState('');
  const [location, setLocation] = useState('');
  const [meetingUrl, setMeetingUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [prepNotes, setPrepNotes] = useState('');
  const [selectedAppId, setSelectedAppId] = useState(route.params?.applicationId ?? '');
  const [submitting, setSubmitting] = useState(false);

  React.useEffect(() => {
    loadApplications({ is_archived: false });
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!time.trim()) {
      Alert.alert('Error', 'Please enter a time.');
      return;
    }
    setSubmitting(true);
    try {
      await createInterview({
        application_id: selectedAppId || '',
        type,
        date,
        time: time.trim(),
        duration_minutes: duration ? parseInt(duration, 10) : null,
        interviewer: interviewer || null,
        location: location || null,
        meeting_url: meetingUrl || null,
        phone_number: null,
        notes,
        preparation_notes: prepNotes,
        outcome: null,
      });
      navigation.goBack();
    } catch {
      Alert.alert('Error', 'Failed to create interview.');
    } finally {
      setSubmitting(false);
    }
  }, [type, date, time, duration, interviewer, location, meetingUrl, notes, prepNotes, selectedAppId, createInterview, navigation]);

  const styles = useThemedStyles((t: Theme) => {
    return StyleSheet.create({
      safeArea: { flex: 1, backgroundColor: t.colors.background } as ViewStyle,
      header: {
        flexDirection: 'row' as const, alignItems: 'center' as const,
        justifyContent: 'space-between' as const, paddingTop: insets.top + t.spacing.sm,
        paddingBottom: t.spacing.md, paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      headerTitle: {
        fontSize: t.fontSize.xl, fontWeight: t.fontWeight.bold as TextStyle['fontWeight'], color: t.colors.text,
      } as TextStyle,
      headerBtn: { padding: t.spacing.sm } as ViewStyle,
      content: { flex: 1, paddingHorizontal: t.spacing.lg } as ViewStyle,
      sectionTitle: {
        fontSize: t.fontSize.sm, color: theme.colors.textTertiary,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
        textTransform: 'uppercase' as const, letterSpacing: 1,
        marginBottom: t.spacing.sm, marginTop: t.spacing.xl,
      } as TextStyle,
      typeRow: {
        flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: t.spacing.sm, marginBottom: t.spacing.md,
      } as ViewStyle,
      typeChip: {
        paddingHorizontal: t.spacing.md, paddingVertical: t.spacing.sm,
        borderRadius: t.borderRadius.lg, borderWidth: 1.5, borderColor: t.colors.border,
        backgroundColor: t.colors.surface,
      } as ViewStyle,
      typeChipActive: { borderColor: t.colors.primary, backgroundColor: t.colors.primary + '15' } as ViewStyle,
      typeChipText: { fontSize: t.fontSize.sm, color: t.colors.textSecondary } as TextStyle,
      typeChipTextActive: { color: t.colors.primary, fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'] } as TextStyle,
      appItem: {
        flexDirection: 'row' as const, alignItems: 'center' as const,
        paddingVertical: t.spacing.md, paddingHorizontal: t.spacing.md,
        borderRadius: t.borderRadius.lg, borderWidth: 1.5, borderColor: t.colors.border,
        backgroundColor: t.colors.surface, marginBottom: t.spacing.sm,
      } as ViewStyle,
      appItemSelected: { borderColor: t.colors.primary, backgroundColor: t.colors.primary + '10' } as ViewStyle,
      appItemTitle: {
        flex: 1, fontSize: t.fontSize.md, fontWeight: t.fontWeight.medium as TextStyle['fontWeight'], color: t.colors.text,
      } as TextStyle,
      footer: {
        flexDirection: 'row' as const, paddingHorizontal: t.spacing.lg,
        paddingVertical: t.spacing.lg, paddingBottom: insets.bottom + t.spacing.lg,
        gap: t.spacing.md, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: t.colors.borderLight,
      } as ViewStyle,
      footerBtn: { flex: 1 } as ViewStyle,
    });
  });

  const INTERVIEW_TYPES: Interview['type'][] = ['recruiter', 'hr', 'behavioral', 'technical', 'coding', 'system_design', 'manager', 'final', 'other'];

  return (
    <KeyboardAvoidingView style={styles.safeArea} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.headerBtn} accessibilityLabel="Cancel">
          <Icon name="close" size={24} color={theme.colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>New Interview</Text>
        <View style={styles.headerBtn} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <Text style={styles.sectionTitle}>Application</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: t.spacing.md }}>
          {applications.slice(0, 10).map((app) => (
            <Pressable
              key={app.id}
              style={[styles.appItem, selectedAppId === app.id && styles.appItemSelected, { marginRight: t.spacing.sm, minWidth: 160 }]}
              onPress={() => setSelectedAppId(app.id)}
            >
              <Text style={styles.appItemTitle} numberOfLines={1}>{app.job_title}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Interview Type</Text>
        <View style={styles.typeRow}>
          {INTERVIEW_TYPES.map((t2) => (
            <Pressable
              key={t2}
              style={[styles.typeChip, type === t2 && styles.typeChipActive]}
              onPress={() => setType(t2)}
            >
              <Text style={[styles.typeChipText, type === t2 && styles.typeChipTextActive]}>
                {t2.replace('_', ' ')}
              </Text>
            </Pressable>
          ))}
        </View>

        <AppDatePicker label="Date" value={date} onChange={setDate} />
        <AppInput label="Time" value={time} onChangeText={setTime} placeholder="e.g. 10:00" keyboardType="numbers-and-punctuation" leftIcon="clock-outline" />
        <AppInput label="Duration (minutes)" value={duration} onChangeText={setDuration} keyboardType="numeric" leftIcon="timer-outline" />
        <AppInput label="Interviewer" value={interviewer} onChangeText={setInterviewer} placeholder="Name of interviewer" leftIcon="account-outline" />
        <AppInput label="Location" value={location} onChangeText={setLocation} placeholder="Meeting location" leftIcon="map-marker-outline" />
        <AppInput label="Meeting URL" value={meetingUrl} onChangeText={setMeetingUrl} placeholder="https://..." leftIcon="link" keyboardType="url" />
        <AppInput label="Preparation Notes" value={prepNotes} onChangeText={setPrepNotes} multiline numberOfLines={3} />
        <AppInput label="Notes" value={notes} onChangeText={setNotes} multiline numberOfLines={3} />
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

      <LoadingOverlay visible={submitting} message="Creating interview..." />
    </KeyboardAvoidingView>
  );
};
