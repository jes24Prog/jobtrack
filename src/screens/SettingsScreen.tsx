import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Switch,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemedStyles } from '@theme/styled';
import { Theme, useTheme } from '@theme/ThemeContext';
import { RootStackParamList } from '@navigation/types';
import { useSettings } from '@hooks/useSettings';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppCard, Divider, Icon, ConfirmDialog } from '@components';
import RNShare from 'react-native-share';
import { exportToJSON } from '@utils/exportUtils';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Settings'>;

export const SettingsScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { theme, mode, setMode } = useTheme();
  const insets = useSafeAreaInsets();
  const { settings, loadSettings, updateSettings } = useSettings();
  const [showDeleteAll, setShowDeleteAll] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const handleThemeChange = useCallback(
    (newMode: 'light' | 'dark' | 'system') => {
      setMode(newMode);
      updateSettings({ theme: newMode });
    },
    [setMode, updateSettings],
  );

  const handleExport = useCallback(async () => {
    try {
      const filePath = await exportToJSON({}, 'jobtrack-export');
      await RNShare.open({ url: `file://${filePath}`, type: 'application/json' });
    } catch {
      // share cancelled or error
    }
  }, []);

  const styles = useThemedStyles((t: Theme) => {
    return StyleSheet.create({
      safeArea: {
        flex: 1,
        backgroundColor: t.colors.background,
      } as ViewStyle,
      header: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        paddingTop: insets.top + t.spacing.sm,
        paddingBottom: t.spacing.md,
        paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      headerBtn: {
        padding: t.spacing.sm,
        marginRight: t.spacing.sm,
      } as ViewStyle,
      headerTitle: {
        fontSize: t.fontSize.xl,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text,
      } as TextStyle,
      content: {
        paddingHorizontal: t.spacing.lg,
        paddingBottom: t.spacing.xxxxl,
      } as ViewStyle,
      sectionTitle: {
        fontSize: t.fontSize.sm,
        fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'],
        color: theme.colors.textTertiary,
        textTransform: 'uppercase' as const,
        letterSpacing: 1,
        marginTop: t.spacing.xxl,
        marginBottom: t.spacing.md,
        marginLeft: t.spacing.xs,
      } as TextStyle,
      settingRow: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        justifyContent: 'space-between' as const,
        paddingVertical: t.spacing.md,
        paddingHorizontal: t.spacing.md,
      } as ViewStyle,
      settingInfo: {
        flex: 1,
        marginRight: t.spacing.md,
      } as ViewStyle,
      settingLabel: {
        fontSize: t.fontSize.md,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
        color: t.colors.text,
      } as TextStyle,
      settingDescription: {
        fontSize: t.fontSize.sm,
        color: theme.colors.textTertiary,
        marginTop: 2,
      } as TextStyle,
      themeRow: {
        flexDirection: 'row' as const,
        paddingHorizontal: t.spacing.lg,
        gap: t.spacing.sm,
        marginBottom: t.spacing.md,
      } as ViewStyle,
      themeOption: {
        flex: 1,
        alignItems: 'center' as const,
        paddingVertical: t.spacing.md,
        borderRadius: t.borderRadius.lg,
        borderWidth: 1.5,
        borderColor: t.colors.border,
        backgroundColor: t.colors.surface,
      } as ViewStyle,
      themeOptionActive: {
        borderColor: t.colors.primary,
        backgroundColor: t.colors.primary + '15',
      } as ViewStyle,
      themeOptionText: {
        fontSize: t.fontSize.sm,
        color: t.colors.textSecondary,
        marginTop: t.spacing.xs,
      } as TextStyle,
      themeOptionTextActive: {
        color: t.colors.primary,
        fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'],
      } as TextStyle,
      dangerText: {
        color: t.colors.error,
      } as TextStyle,
    });
  });

  return (
    <View style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.headerBtn} accessibilityLabel="Go back">
          <Icon name="arrow-left" size={24} color={theme.colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Appearance</Text>
        <View style={styles.themeRow}>
          {(['light', 'dark', 'system'] as const).map((t) => (
            <Pressable
              key={t}
              style={[styles.themeOption, mode === t && styles.themeOptionActive]}
              onPress={() => handleThemeChange(t)}
            >
              <Icon
                name={t === 'light' ? 'weather-sunny' : t === 'dark' ? 'weather-night' : 'theme-light-dark'}
                size={24}
                color={mode === t ? theme.colors.primary : theme.colors.textSecondary}
              />
              <Text style={[styles.themeOptionText, mode === t && styles.themeOptionTextActive]}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Notifications</Text>
        <AppCard variant="flat" padding={0}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Interview Reminders</Text>
              <Text style={styles.settingDescription}>Get notified before interviews</Text>
            </View>
            <Switch
              value={settings?.notification_interviews ?? true}
              onValueChange={(v) => updateSettings({ notification_interviews: v })}
              trackColor={{ true: theme.colors.primary, false: theme.colors.border }}
              thumbColor="#FFFFFF"
            />
          </View>
          <Divider />
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Follow-up Reminders</Text>
              <Text style={styles.settingDescription}>Remind you to follow up</Text>
            </View>
            <Switch
              value={settings?.notification_follow_ups ?? true}
              onValueChange={(v) => updateSettings({ notification_follow_ups: v })}
              trackColor={{ true: theme.colors.primary, false: theme.colors.border }}
              thumbColor="#FFFFFF"
            />
          </View>
          <Divider />
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Task Reminders</Text>
              <Text style={styles.settingDescription}>Remind you about pending tasks</Text>
            </View>
            <Switch
              value={settings?.notification_tasks ?? true}
              onValueChange={(v) => updateSettings({ notification_tasks: v })}
              trackColor={{ true: theme.colors.primary, false: theme.colors.border }}
              thumbColor="#FFFFFF"
            />
          </View>
          <Divider />
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Deadline Alerts</Text>
              <Text style={styles.settingDescription}>Alert before application deadlines</Text>
            </View>
            <Switch
              value={settings?.notification_deadlines ?? true}
              onValueChange={(v) => updateSettings({ notification_deadlines: v })}
              trackColor={{ true: theme.colors.primary, false: theme.colors.border }}
              thumbColor="#FFFFFF"
            />
          </View>
        </AppCard>

        <Text style={styles.sectionTitle}>Data</Text>
        <AppCard variant="flat" padding={0}>
          <Pressable style={styles.settingRow} onPress={handleExport}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Export Data</Text>
              <Text style={styles.settingDescription}>Export your data as JSON</Text>
            </View>
            <Icon name="chevron-right" size={20} color={theme.colors.textTertiary} />
          </Pressable>
          <Divider />
          <Pressable style={styles.settingRow} onPress={() => navigation.navigate('ImportExport' as never)}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Import Data</Text>
              <Text style={styles.settingDescription}>Import data from a file</Text>
            </View>
            <Icon name="chevron-right" size={20} color={theme.colors.textTertiary} />
          </Pressable>
          <Divider />
          <Pressable style={styles.settingRow} onPress={() => navigation.navigate('BackupRestore' as never)}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Backup & Restore</Text>
              <Text style={styles.settingDescription}>Create or restore backups</Text>
            </View>
            <Icon name="chevron-right" size={20} color={theme.colors.textTertiary} />
          </Pressable>
          <Divider />
          <Pressable style={styles.settingRow} onPress={() => setShowDeleteAll(true)}>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingLabel, styles.dangerText]}>Delete All Data</Text>
              <Text style={styles.settingDescription}>Permanently delete all data</Text>
            </View>
            <Icon name="chevron-right" size={20} color={theme.colors.error} />
          </Pressable>
        </AppCard>

        <Text style={styles.sectionTitle}>Security</Text>
        <AppCard variant="flat" padding={0}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Biometric Lock</Text>
              <Text style={styles.settingDescription}>Require authentication to open app</Text>
            </View>
            <Switch
              value={settings?.biometric_enabled ?? false}
              onValueChange={(v) => updateSettings({ biometric_enabled: v })}
              trackColor={{ true: theme.colors.primary, false: theme.colors.border }}
              thumbColor="#FFFFFF"
            />
          </View>
        </AppCard>

        <Text style={styles.sectionTitle}>About</Text>
        <AppCard variant="flat" padding={0}>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Version</Text>
            <Text style={{ color: theme.colors.textSecondary }}>1.0.0</Text>
          </View>
          <Divider />
          <Pressable style={styles.settingRow}>
            <Text style={styles.settingLabel}>Changelog</Text>
            <Icon name="chevron-right" size={20} color={theme.colors.textTertiary} />
          </Pressable>
        </AppCard>

        <View style={{ height: 40 }} />
      </ScrollView>

      <ConfirmDialog
        visible={showDeleteAll}
        title="Delete All Data?"
        message="This will permanently delete all your applications, interviews, tasks, and notes. This action cannot be undone."
        confirmText="Delete All"
        cancelText="Cancel"
        onConfirm={() => setShowDeleteAll(false)}
        onCancel={() => setShowDeleteAll(false)}
        variant="danger"
      />
    </View>
  );
};
