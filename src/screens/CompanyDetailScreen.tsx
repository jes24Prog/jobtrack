import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemedStyles } from '@theme/styled';
import { Theme, useTheme } from '@theme/ThemeContext';
import { RootStackParamList } from '@navigation/types';
import { useCompanies } from '@hooks/useCompanies';
import { useApplications } from '@hooks/useApplications';
import { useContacts } from '@hooks/useContacts';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CompanyAvatar, EmptyState, AppCard, ConfirmDialog, Icon, ApplicationCard } from '@components';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'CompanyDetail'>;

export const CompanyDetailScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { companyId } = route.params;
  const { companies, loadCompanies, deleteCompany } = useCompanies();
  const { applications, loadApplications } = useApplications();
  const { contacts, loadByCompany } = useContacts();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const company = companies.find((c) => c.id === companyId);
  const companyApps = applications.filter((a) => a.company_id === companyId);

  useEffect(() => {
    loadCompanies();
    loadApplications({ is_archived: false });
    loadByCompany(companyId);
  }, [companyId]);

  const handleDelete = useCallback(async () => {
    await deleteCompany(companyId);
    navigation.goBack();
  }, [companyId, deleteCompany, navigation]);

  const styles = useThemedStyles((t: Theme) => {
    return StyleSheet.create({
      safeArea: { flex: 1, backgroundColor: t.colors.background } as ViewStyle,
      header: {
        flexDirection: 'row' as const, justifyContent: 'space-between' as const,
        alignItems: 'center' as const, paddingTop: insets.top + t.spacing.sm,
        paddingBottom: t.spacing.md, paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      headerActions: { flexDirection: 'row' as const, gap: t.spacing.sm } as ViewStyle,
      headerBtn: {
        width: 40, height: 40, borderRadius: 20, alignItems: 'center' as const,
        justifyContent: 'center' as const, backgroundColor: t.colors.surface,
        borderWidth: 1, borderColor: t.colors.border,
      } as ViewStyle,
      hero: { alignItems: 'center' as const, paddingVertical: t.spacing.xl, paddingHorizontal: t.spacing.lg } as ViewStyle,
      companyName: {
        fontSize: t.fontSize.xxl, fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text, marginTop: t.spacing.md, textAlign: 'center' as const,
      } as TextStyle,
      infoText: {
        fontSize: t.fontSize.md, color: t.colors.textSecondary,
        marginTop: t.spacing.xs, textAlign: 'center' as const,
      } as TextStyle,
      section: { paddingHorizontal: t.spacing.lg, marginBottom: t.spacing.xxl } as ViewStyle,
      sectionTitle: {
        fontSize: t.fontSize.xl, fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text, marginBottom: t.spacing.md,
      } as TextStyle,
      detailRow: {
        flexDirection: 'row' as const, alignItems: 'center' as const,
        paddingVertical: t.spacing.md,
        borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: t.colors.borderLight,
      } as ViewStyle,
      detailLabel: { fontSize: t.fontSize.sm, color: t.colors.textTertiary, width: 80 } as TextStyle,
      detailValue: {
        flex: 1, fontSize: t.fontSize.md, fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
        color: t.colors.text,
      } as TextStyle,
      contactRow: {
        flexDirection: 'row' as const, alignItems: 'center' as const,
        paddingVertical: t.spacing.md,
        borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: t.colors.borderLight,
      } as ViewStyle,
      contactInfo: { flex: 1, marginLeft: t.spacing.md } as ViewStyle,
      contactName: { fontSize: t.fontSize.md, fontWeight: t.fontWeight.medium as TextStyle['fontWeight'], color: t.colors.text } as TextStyle,
      contactPosition: { fontSize: t.fontSize.sm, color: t.colors.textSecondary } as TextStyle,
    });
  });

  if (!company) {
    return (
      <View style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable style={styles.headerBtn} onPress={() => navigation.goBack()}>
            <Icon name="arrow-left" size={20} color={theme.colors.text} />
          </Pressable>
        </View>
        <EmptyState icon="office-building-outline" title="Company Not Found" message="This company could not be found." />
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
          <Pressable style={styles.headerBtn} onPress={() => navigation.navigate('EditCompany', { companyId })} accessibilityLabel="Edit">
            <Icon name="pencil" size={20} color={theme.colors.textSecondary} />
          </Pressable>
          <Pressable style={styles.headerBtn} onPress={() => setShowDeleteDialog(true)} accessibilityLabel="Delete">
            <Icon name="delete" size={20} color={theme.colors.error} />
          </Pressable>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <CompanyAvatar name={company.name} logo_uri={company.logo_uri} size="lg" />
          <Text style={styles.companyName}>{company.name}</Text>
          {company.industry && <Text style={styles.infoText}>{company.industry}</Text>}
          {company.location && <Text style={styles.infoText}>{company.location}</Text>}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Details</Text>
          <AppCard variant="outlined" padding={0}>
            {company.website && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Website</Text>
                <Text style={[styles.detailValue, { color: theme.colors.primary }]}>{company.website}</Text>
              </View>
            )}
            {company.size && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Size</Text>
                <Text style={styles.detailValue}>{company.size}</Text>
              </View>
            )}
          </AppCard>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Applications ({companyApps.length})</Text>
          {companyApps.length === 0 ? (
            <Text style={{ color: theme.colors.textTertiary }}>No applications for this company.</Text>
          ) : (
            companyApps.map((app) => (
              <ApplicationCard
                key={app.id}
                application={app}
                onPress={() => navigation.navigate('ApplicationDetail', { applicationId: app.id })}
              />
            ))
          )}
        </View>

        {contacts.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Contacts ({contacts.length})</Text>
            <AppCard variant="outlined" padding={0}>
              {contacts.map((c) => (
                <Pressable
                  key={c.id}
                  style={styles.contactRow}
                  onPress={() => navigation.navigate('ContactDetail', { contactId: c.id })}
                >
                  <CompanyAvatar name={c.name} logo_uri={null} size="sm" />
                  <View style={styles.contactInfo}>
                    <Text style={styles.contactName}>{c.name}</Text>
                    {c.position && <Text style={styles.contactPosition}>{c.position}</Text>}
                  </View>
                  <Icon name="chevron-right" size={18} color={theme.colors.textTertiary} />
                </Pressable>
              ))}
            </AppCard>
          </View>
        )}

        {company.notes && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Notes</Text>
            <AppCard variant="outlined" padding={16}>
              <Text style={{ fontSize: theme.fontSize.md, color: theme.colors.text, lineHeight: 22 }}>{company.notes}</Text>
            </AppCard>
          </View>
        )}
        <View style={{ height: 40 }} />
      </ScrollView>

      <ConfirmDialog
        visible={showDeleteDialog}
        title="Delete Company?"
        message="This will remove the company record. Applications linked to it will keep their data."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteDialog(false)}
        variant="danger"
      />
    </View>
  );
};
