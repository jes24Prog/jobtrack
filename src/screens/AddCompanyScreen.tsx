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
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemedStyles } from '@theme/styled';
import { Theme, useTheme } from '@theme/ThemeContext';
import { RootStackParamList } from '@navigation/types';
import { useCompanies } from '@hooks/useCompanies';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppInput, AppButton, Icon, LoadingOverlay } from '@components';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const AddCompanyScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { createCompany } = useCompanies();

  const [name, setName] = useState('');
  const [website, setWebsite] = useState('');
  const [industry, setIndustry] = useState('');
  const [size, setSize] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = useCallback(async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a company name.');
      return;
    }
    setSubmitting(true);
    try {
      await createCompany({
        name: name.trim(),
        logo_uri: null,
        website: website || null,
        industry: industry || null,
        size: size || null,
        location: location || null,
        notes,
      });
      navigation.goBack();
    } catch {
      Alert.alert('Error', 'Failed to create company.');
    } finally {
      setSubmitting(false);
    }
  }, [name, website, industry, size, location, notes, createCompany, navigation]);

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
        <Text style={styles.headerTitle}>New Company</Text>
        <View style={styles.headerBtn} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <AppInput label="Company Name" value={name} onChangeText={setName} leftIcon="office-building-outline" />
        <AppInput label="Website" value={website} onChangeText={setWebsite} leftIcon="web" keyboardType="url" placeholder="https://..." />
        <AppInput label="Industry" value={industry} onChangeText={setIndustry} leftIcon="domain" placeholder="e.g. Technology" />
        <AppInput label="Company Size" value={size} onChangeText={setSize} leftIcon="account-group" placeholder="e.g. 50-200 employees" />
        <AppInput label="Location" value={location} onChangeText={setLocation} leftIcon="map-marker-outline" />
        <AppInput label="Notes" value={notes} onChangeText={setNotes} multiline numberOfLines={4} />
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

      <LoadingOverlay visible={submitting} message="Creating company..." />
    </KeyboardAvoidingView>
  );
};
