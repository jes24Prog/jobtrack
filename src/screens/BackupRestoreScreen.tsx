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
import { AppCard, Icon, LoadingOverlay, ConfirmDialog } from '@components';
import { createBackup, restoreBackup } from '@utils/exportUtils';


type Nav = NativeStackNavigationProp<MoreStackParamList, 'BackupRestore'>;

export const BackupRestoreScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [showRestoreDialog, setShowRestoreDialog] = useState(false);

  const handleBackup = useCallback(async () => {
    setLoading(true);
    setLoadingMessage('Creating backup...');
    try {
      const path = await createBackup();
      Alert.alert('Backup Created', `Backup saved successfully.`);
    } catch {
      Alert.alert('Error', 'Failed to create backup.');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleRestore = useCallback(() => {
    setShowRestoreDialog(false);
    Alert.alert('Coming Soon', 'File-based restore will be available in a future update.');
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
      infoText: {
        fontSize: t.fontSize.md, color: t.colors.textSecondary, lineHeight: 22,
        marginBottom: t.spacing.xxl,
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
        <Text style={styles.headerTitle}>Backup / Restore</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.infoText}>
          Create backups of your data to keep it safe. You can restore from a backup file at any time.
        </Text>

        <Text style={styles.sectionTitle}>Backup</Text>
        <AppCard variant="elevated" padding={0}>
          <Pressable style={styles.optionCard} onPress={handleBackup}>
            <View style={[styles.optionIcon, { backgroundColor: theme.colors.primaryLight + '30' }]}>
              <Icon name="cloud-upload" size={24} color={theme.colors.primary} />
            </View>
            <View style={styles.optionInfo}>
              <Text style={styles.optionTitle}>Create Backup</Text>
              <Text style={styles.optionDesc}>Save a backup of all your data</Text>
            </View>
            <Icon name="chevron-right" size={20} color={theme.colors.textTertiary} />
          </Pressable>
        </AppCard>

        <Text style={styles.sectionTitle}>Restore</Text>
        <AppCard variant="elevated" padding={0}>
          <Pressable style={styles.optionCard} onPress={() => setShowRestoreDialog(true)}>
            <View style={[styles.optionIcon, { backgroundColor: theme.colors.warningLight + '30' }]}>
              <Icon name="cloud-download" size={24} color={theme.colors.warning} />
            </View>
            <View style={styles.optionInfo}>
              <Text style={styles.optionTitle}>Restore from Backup</Text>
              <Text style={styles.optionDesc}>Restore data from a backup file</Text>
            </View>
            <Icon name="chevron-right" size={20} color={theme.colors.textTertiary} />
          </Pressable>
        </AppCard>

        <View style={{ height: 40 }} />
      </ScrollView>

      <ConfirmDialog
        visible={showRestoreDialog}
        title="Restore Backup?"
        message="This will replace your current data with the backup data. Make sure you have a recent backup of your current data."
        confirmText="Continue"
        cancelText="Cancel"
        onConfirm={handleRestore}
        onCancel={() => setShowRestoreDialog(false)}
        variant="warning"
      />

      <LoadingOverlay visible={loading} message={loadingMessage} />
    </View>
  );
};
