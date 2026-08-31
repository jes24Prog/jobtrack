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
import { useOffers } from '@hooks/useOffers';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppInput, AppButton, AppDatePicker, SalaryInput, Icon, LoadingOverlay } from '@components';
import { Offer } from '@types';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'AddOffer'>;

export const AddOfferScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { createOffer } = useOffers();

  const [baseSalary, setBaseSalary] = useState('');
  const [bonus, setBonus] = useState('');
  const [equity, setEquity] = useState('');
  const [benefits, setBenefits] = useState('');
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [expirationDate, setExpirationDate] = useState<Date | null>(null);
  const [status, setStatus] = useState<Offer['status']>('received');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = useCallback(async () => {
    setSubmitting(true);
    try {
      await createOffer({
        application_id: route.params.applicationId,
        base_salary: baseSalary ? Number(baseSalary) : null,
        bonus: bonus ? Number(bonus) : null,
        equity: equity || null,
        benefits: benefits || null,
        start_date: startDate,
        expiration_date: expirationDate,
        status,
        notes,
      });
      navigation.goBack();
    } catch {
      Alert.alert('Error', 'Failed to create offer.');
    } finally {
      setSubmitting(false);
    }
  }, [baseSalary, bonus, equity, benefits, startDate, expirationDate, status, notes, route.params.applicationId, createOffer, navigation]);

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
      footer: {
        flexDirection: 'row' as const, paddingHorizontal: t.spacing.lg,
        paddingVertical: t.spacing.lg, paddingBottom: insets.bottom + t.spacing.lg,
        gap: t.spacing.md, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: t.colors.borderLight,
      } as ViewStyle,
      footerBtn: { flex: 1 } as ViewStyle,
    });
  });

  const OFFER_STATUSES: Offer['status'][] = ['received', 'reviewing', 'negotiating', 'accepted', 'declined'];

  return (
    <KeyboardAvoidingView style={styles.safeArea} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.headerBtn} accessibilityLabel="Cancel">
          <Icon name="close" size={24} color={theme.colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>New Offer</Text>
        <View style={styles.headerBtn} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <AppInput label="Base Salary" value={baseSalary} onChangeText={setBaseSalary} keyboardType="numeric" leftIcon="cash" />
        <AppInput label="Bonus" value={bonus} onChangeText={setBonus} keyboardType="numeric" leftIcon="gift" />
        <AppInput label="Equity" value={equity} onChangeText={setEquity} placeholder="e.g. 0.1% over 4 years" leftIcon="chart-line" />
        <AppInput label="Benefits" value={benefits} onChangeText={setBenefits} multiline numberOfLines={3} placeholder="Health, dental, vision..." />
        <AppDatePicker label="Start Date" value={startDate} onChange={setStartDate} />
        <AppDatePicker label="Expiration Date" value={expirationDate} onChange={setExpirationDate} />

        <Text style={styles.sectionTitle}>Status</Text>
        <View style={styles.typeRow}>
          {OFFER_STATUSES.map((s) => (
            <Pressable key={s} style={[styles.typeChip, status === s && styles.typeChipActive]} onPress={() => setStatus(s)}>
              <Text style={[styles.typeChipText, status === s && styles.typeChipTextActive]}>{s.charAt(0).toUpperCase() + s.slice(1)}</Text>
            </Pressable>
          ))}
        </View>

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

      <LoadingOverlay visible={submitting} message="Creating offer..." />
    </KeyboardAvoidingView>
  );
};
