import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemedStyles } from '@theme/styled';
import { Theme, useTheme } from '@theme/ThemeContext';
import { MoreStackParamList } from '@navigation/types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, AppCard, Divider } from '@components';

type Nav = NativeStackNavigationProp<MoreStackParamList, 'MoreMain'>;

interface MenuItem {
  icon: string;
  label: string;
  screen: keyof MoreStackParamList;
  color: string;
}

const MENU_ITEMS: MenuItem[] = [
  { icon: 'cog', label: 'Settings', screen: 'Settings', color: '#64748B' },
  { icon: 'flag-outline', label: 'Goals', screen: 'Settings', color: '#8B5CF6' },
  { icon: 'tag-outline', label: 'Manage Tags', screen: 'TagManagement', color: '#0EA5E9' },
  { icon: 'bookmark-check-outline', label: 'Manage Statuses', screen: 'StatusManagement', color: '#10B981' },
  { icon: 'archive-outline', label: 'Archived Applications', screen: 'ArchivedApplications', color: '#F59E0B' },
  { icon: 'import', label: 'Import / Export', screen: 'ImportExport', color: '#6366F1' },
  { icon: 'cloud-upload-outline', label: 'Backup / Restore', screen: 'BackupRestore', color: '#14B8A6' },
];

export const MoreScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  const styles = useThemedStyles((t: Theme) => {
    return StyleSheet.create({
      safeArea: {
        flex: 1,
        backgroundColor: t.colors.background,
      } as ViewStyle,
      header: {
        paddingTop: insets.top + t.spacing.md,
        paddingBottom: t.spacing.xl,
        paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      headerTitle: {
        fontSize: t.fontSize.xxxxl,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text,
      } as TextStyle,
      menuContainer: {
        paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      menuItem: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        paddingVertical: t.spacing.lg,
        paddingHorizontal: t.spacing.md,
      } as ViewStyle,
      menuIcon: {
        width: 40,
        height: 40,
        borderRadius: t.borderRadius.lg,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        marginRight: t.spacing.md,
      } as ViewStyle,
      menuLabel: {
        flex: 1,
        fontSize: t.fontSize.lg,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
        color: t.colors.text,
      } as TextStyle,
      chevron: {
        color: t.colors.textTertiary,
      } as ViewStyle,
      versionText: {
        fontSize: t.fontSize.sm,
        color: theme.colors.textTertiary,
        textAlign: 'center' as const,
        marginTop: t.spacing.xxxl,
        paddingBottom: t.spacing.xxxl,
      } as TextStyle,
    });
  });

  return (
    <View style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>More</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.menuContainer}>
          {MENU_ITEMS.map((item, index) => (
            <React.Fragment key={item.label}>
              <Pressable
                style={styles.menuItem}
                onPress={() => navigation.navigate(item.screen as never)}
                accessibilityLabel={item.label}
                accessibilityRole="button"
              >
                <View style={[styles.menuIcon, { backgroundColor: item.color + '20' }]}>
                  <Icon name={item.icon} size={22} color={item.color} />
                </View>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Icon name="chevron-right" size={20} color={theme.colors.textTertiary} />
              </Pressable>
              {index < MENU_ITEMS.length - 1 && <Divider />}
            </React.Fragment>
          ))}
        </View>

        <Text style={styles.versionText}>JobTrack v1.0.0</Text>
      </ScrollView>
    </View>
  );
};
