import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemedStyles } from '@theme/styled';
import { Theme, useTheme } from '@theme/ThemeContext';
import { MoreStackParamList } from '@navigation/types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApplications } from '@hooks/useApplications';
import { useCompanies } from '@hooks/useCompanies';
import { AppCard, AppButton, Icon, LoadingOverlay } from '@components';
import { exportToJSON, exportToCSV, generateApplicationExportData } from '@utils/exportUtils';
import RNShare from 'react-native-share';

type Nav = NativeStackNavigationProp<MoreStackParamList, 'ImportExport'>;

export const ImportExportScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { applications, loadApplications } = useApplications();
  const { companies, loadCompanies } = useCompanies();
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');

  const handleExportJSON = useCallback(async () => {
    setLoading(true);
    setLoadingMessage('Exporting JSON...');
    try {
      await loadApplications();
      await loadCompanies();
      const filePath = await exportToJSON(applications, `jobtrack-export-${Date.now()}`);
      await RNShare.open({ url: `file://${filePath}`, type: 'application/json' });
      Alert.alert('Success', 'Data exported successfully.');
    } catch {
      Alert.alert('Error', 'Failed to export data.');
    } finally {
      setLoading(false);
    }
  }, [applications, loadApplications, loadCompanies]);

  const handleExportCSV = useCallback(async () => {
    setLoading(true);
    setLoadingMessage('Exporting CSV...');
    try {
      await loadApplications();
      await loadCompanies();
      const exportData = generateApplicationExportData(applications, companies);
      const csvData = exportData.map((row) => row as unknown as Record<string, string>);
      const columns = Object.keys(csvData[0] ?? {}).map((key) => ({ key, header: key }));
      const filePath = await exportToCSV(applications, `jobtrack-export-${Date.now()}`, columns);
      await RNShare.open({ url: `file://${filePath}`, type: 'text/csv' });
      Alert.alert('Success', 'CSV exported successfully.');
    } catch {
      Alert.alert('Error', 'Failed to export CSV.');
    } finally {
      setLoading(false);
    }
  }, [applications, companies, loadApplications, loadCompanies]);

  const handleImport = useCallback(() => {
    Alert.alert('Coming Soon', 'File import will be available in a future update.');
  }, []);

  const styles = useThemedStyles((t: Theme) => {
    return StyleSheet.create({
      safeArea: { flex: 1, backgroundColor: t.colors.background } as ViewStyle,
      header: {
        flexDirection: 'row' as const, alignItems: 'center' as const,
        paddingTop: insets.top + t.spacing.sm, paddingBottom: t.spacing.md, paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      headerBtn: { padding: t.spacing.sm, marginRight: t.spacing.sm } as ViewStyle,
      headerTitle: { fontSize: t.fontSize.xl, fontWeight: t.fontWeight.bold as TextStyle['fontWeight'], color: t.colors.text, flex: 1 } as TextStyle,
      content: { flex: 1, paddingHorizontal: t.spacing.lg } as ViewStyle,
      sectionTitle: {
        fontSize: t.fontSize.xl, fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text, marginBottom: t.spacing.md, marginTop: t.spacing.xxl,
      } as TextStyle,
      optionCard: {
        flexDirection: 'row' as const, alignItems: 'center' as const,
        paddingVertical: t.spacing.lg, paddingHorizontal: t.spacing.md,
        marginBottom: t.spacing.sm,
      } as ViewStyle,
      optionIcon: {
        width: 48, height: 48, borderRadius: t.borderRadius.lg,
        alignItems: 'center' as const, justifyContent: 'center' as const,
        marginRight: t.spacing.md,
      } as ViewStyle,
      optionInfo: { flex: 1 } as ViewStyle,
      optionTitle: { fontSize: t.fontSize.lg, fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'], color: t.colors.text } as TextStyle,
      optionDesc: { fontSize: t.fontSize.sm, color: t.colors.textSecondary, marginTop: 2 } as TextStyle,
    });
  });

  return (
    <View style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.headerBtn} accessibilityLabel="Go back">
          <Icon name="arrow-left" size={24} color={theme.colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Import / Export</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Export</Text>
        <AppCard variant="elevated" padding={0}>
          <Pressable style={styles.optionCard} onPress={handleExportJSON}>
            <View style={[styles.optionIcon, { backgroundColor: theme.colors.primaryLight + '30' }]}>
              <Icon name="file-export" size={24} color={theme.colors.primary} />
            </View>
            <View style={styles.optionInfo}>
              <Text style={styles.optionTitle}>Export as JSON</Text>
              <Text style={styles.optionDesc}>Full data export in JSON format</Text>
            </View>
            <Icon name="chevron-right" size={20} color={theme.colors.textTertiary} />
          </Pressable>
          <Pressable style={styles.optionCard} onPress={handleExportCSV}>
            <View style={[styles.optionIcon, { backgroundColor: theme.colors.successLight + '30' }]}>
              <Icon name="file-delimited" size={24} color={theme.colors.success} />
            </View>
            <View style={styles.optionInfo}>
              <Text style={styles.optionTitle}>Export as CSV</Text>
              <Text style={styles.optionDesc}>Spreadsheet-compatible format</Text>
            </View>
            <Icon name="chevron-right" size={20} color={theme.colors.textTertiary} />
          </Pressable>
        </AppCard>

        <Text style={styles.sectionTitle}>Import</Text>
        <AppCard variant="elevated" padding={0}>
          <Pressable style={styles.optionCard} onPress={handleImport}>
            <View style={[styles.optionIcon, { backgroundColor: theme.colors.warningLight + '30' }]}>
              <Icon name="file-import" size={24} color={theme.colors.warning} />
            </View>
            <View style={styles.optionInfo}>
              <Text style={styles.optionTitle}>Import JSON</Text>
              <Text style={styles.optionDesc}>Import data from a JSON file</Text>
            </View>
            <Icon name="chevron-right" size={20} color={theme.colors.textTertiary} />
          </Pressable>
        </AppCard>

        <View style={{ height: 40 }} />
      </ScrollView>

      <LoadingOverlay visible={loading} message={loadingMessage} />
    </View>
  );
};
