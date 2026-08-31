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
import { useContacts } from '@hooks/useContacts';
import { useCompanies } from '@hooks/useCompanies';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppInput, AppButton, Icon, LoadingOverlay } from '@components';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'AddContact'>;

export const AddContactScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { createContact } = useContacts();
  const { companies, loadCompanies } = useCompanies();

  const [name, setName] = useState('');
  const [position, setPosition] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [relationship, setRelationship] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedCompanyId, setSelectedCompanyId] = useState(route.params?.companyId ?? '');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadCompanies();
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a contact name.');
      return;
    }
    setSubmitting(true);
    try {
      await createContact({
        name: name.trim(),
        position: position || null,
        company_id: selectedCompanyId || null,
        email: email || null,
        phone: phone || null,
        linkedin: linkedin || null,
        notes,
        relationship: relationship || null,
      });
      navigation.goBack();
    } catch {
      Alert.alert('Error', 'Failed to create contact.');
    } finally {
      setSubmitting(false);
    }
  }, [name, position, selectedCompanyId, email, phone, linkedin, notes, relationship, createContact, navigation]);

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
      companyItem: {
        flexDirection: 'row' as const, alignItems: 'center' as const,
        paddingVertical: t.spacing.md, paddingHorizontal: t.spacing.md,
        borderRadius: t.borderRadius.lg, borderWidth: 1.5, borderColor: t.colors.border,
        backgroundColor: t.colors.surface, marginBottom: t.spacing.sm,
      } as ViewStyle,
      companyItemSelected: { borderColor: t.colors.primary, backgroundColor: t.colors.primary + '10' } as ViewStyle,
      companyName: { flex: 1, fontSize: t.fontSize.md, fontWeight: t.fontWeight.medium as TextStyle['fontWeight'], color: t.colors.text } as TextStyle,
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
        <Text style={styles.headerTitle}>New Contact</Text>
        <View style={styles.headerBtn} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <AppInput label="Full Name" value={name} onChangeText={setName} leftIcon="account-outline" />
        <AppInput label="Position" value={position} onChangeText={setPosition} leftIcon="briefcase-outline" placeholder="e.g. Recruiter" />
        <AppInput label="Email" value={email} onChangeText={setEmail} leftIcon="email-outline" keyboardType="email-address" />
        <AppInput label="Phone" value={phone} onChangeText={setPhone} leftIcon="phone-outline" keyboardType="phone-pad" />
        <AppInput label="LinkedIn" value={linkedin} onChangeText={setLinkedin} leftIcon="linkedin" placeholder="LinkedIn URL" keyboardType="url" />
        <AppInput label="Relationship" value={relationship} onChangeText={setRelationship} leftIcon="account-group" placeholder="e.g. Recruiter, Referral" />

        <Text style={styles.sectionTitle}>Company</Text>
        <ScrollView style={{ maxHeight: 150 }} showsVerticalScrollIndicator={false}>
          {companies.map((c) => (
            <Pressable
              key={c.id}
              style={[styles.companyItem, selectedCompanyId === c.id && styles.companyItemSelected]}
              onPress={() => setSelectedCompanyId(c.id)}
            >
              <Text style={styles.companyName}>{c.name}</Text>
              {selectedCompanyId === c.id && <Icon name="check-circle" size={20} color={theme.colors.primary} />}
            </Pressable>
          ))}
        </ScrollView>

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

      <LoadingOverlay visible={submitting} message="Creating contact..." />
    </KeyboardAvoidingView>
  );
};
