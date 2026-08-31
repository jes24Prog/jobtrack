import React, { useState, useCallback } from 'react';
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
import { useNotes } from '@hooks/useNotes';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppInput, AppButton, Icon, LoadingOverlay } from '@components';
import { Note } from '@types';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'AddNote'>;

export const AddNoteScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { createNote } = useNotes();

  const [content, setContent] = useState('');
  const [category, setCategory] = useState<Note['category']>('general');
  const [isImportant, setIsImportant] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = useCallback(async () => {
    if (!content.trim()) {
      Alert.alert('Error', 'Please enter some content.');
      return;
    }
    setSubmitting(true);
    try {
      await createNote({
        application_id: route.params?.applicationId ?? null,
        content: content.trim(),
        category,
        is_important: isImportant,
      });
      navigation.goBack();
    } catch {
      Alert.alert('Error', 'Failed to create note.');
    } finally {
      setSubmitting(false);
    }
  }, [content, category, isImportant, route.params?.applicationId, createNote, navigation]);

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
      typeRow: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: t.spacing.sm, marginBottom: t.spacing.md } as ViewStyle,
      typeChip: {
        paddingHorizontal: t.spacing.md, paddingVertical: t.spacing.sm,
        borderRadius: t.borderRadius.lg, borderWidth: 1.5, borderColor: t.colors.border,
        backgroundColor: t.colors.surface,
      } as ViewStyle,
      typeChipActive: { borderColor: t.colors.primary, backgroundColor: t.colors.primary + '15' } as ViewStyle,
      typeChipText: { fontSize: t.fontSize.sm, color: t.colors.textSecondary } as TextStyle,
      typeChipTextActive: { color: t.colors.primary, fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'] } as TextStyle,
      importantRow: {
        flexDirection: 'row' as const, alignItems: 'center' as const,
        paddingVertical: t.spacing.md, gap: t.spacing.sm,
      } as ViewStyle,
      importantText: { fontSize: t.fontSize.md, color: t.colors.text, flex: 1 } as TextStyle,
      footer: {
        flexDirection: 'row' as const, paddingHorizontal: t.spacing.lg,
        paddingVertical: t.spacing.lg, paddingBottom: insets.bottom + t.spacing.lg,
        gap: t.spacing.md, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: t.colors.borderLight,
      } as ViewStyle,
      footerBtn: { flex: 1 } as ViewStyle,
    });
  });

  const CATEGORIES: Note['category'][] = ['general', 'recruiter_notes', 'interview_notes', 'technical_notes', 'company_research', 'salary_discussion', 'follow_up'];

  return (
    <KeyboardAvoidingView style={styles.safeArea} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.headerBtn} accessibilityLabel="Cancel">
          <Icon name="close" size={24} color={theme.colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>New Note</Text>
        <View style={styles.headerBtn} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <AppInput label="Note Content" value={content} onChangeText={setContent} multiline numberOfLines={8} placeholder="Write your note here..." />

        <Text style={styles.sectionTitle}>Category</Text>
        <View style={styles.typeRow}>
          {CATEGORIES.map((c) => (
            <Pressable key={c} style={[styles.typeChip, category === c && styles.typeChipActive]} onPress={() => setCategory(c)}>
              <Text style={[styles.typeChipText, category === c && styles.typeChipTextActive]}>{c.replace('_', ' ')}</Text>
            </Pressable>
          ))}
        </View>

        <Pressable style={styles.importantRow} onPress={() => setIsImportant((prev) => !prev)}>
          <Icon name={isImportant ? 'star' : 'star-outline'} size={22} color={isImportant ? theme.colors.warning : theme.colors.textTertiary} />
          <Text style={styles.importantText}>Mark as important</Text>
        </Pressable>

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

      <LoadingOverlay visible={submitting} message="Creating note..." />
    </KeyboardAvoidingView>
  );
};
