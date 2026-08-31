import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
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
import { useApplications } from '@hooks/useApplications';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ApplicationCard, EmptyState, ConfirmDialog, SearchBar, Icon } from '@components';

type Nav = NativeStackNavigationProp<MoreStackParamList, 'ArchivedApplications'>;

export const ArchivedApplicationsScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { applications, loadApplications, updateApplication } = useApplications();
  const [searchQuery, setSearchQuery] = useState('');
  const [restoreId, setRestoreId] = useState<string | null>(null);

  useEffect(() => {
    loadApplications({ is_archived: true });
  }, []);

  const archived = applications.filter((a) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return a.job_title.toLowerCase().includes(q) || a.tags.some((t) => t.toLowerCase().includes(q));
  });

  const handleRestore = useCallback(async () => {
    if (restoreId) {
      await updateApplication(restoreId, { is_archived: false });
      setRestoreId(null);
      loadApplications({ is_archived: true });
    }
  }, [restoreId, updateApplication, loadApplications]);

  const styles = useThemedStyles((t: Theme) => {
    return StyleSheet.create({
      safeArea: { flex: 1, backgroundColor: t.colors.background } as ViewStyle,
      header: {
        flexDirection: 'row' as const, alignItems: 'center' as const,
        paddingTop: insets.top + t.spacing.sm, paddingBottom: t.spacing.md, paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      headerBtn: { padding: t.spacing.sm, marginRight: t.spacing.sm } as ViewStyle,
      headerTitle: { fontSize: t.fontSize.xl, fontWeight: t.fontWeight.bold as TextStyle['fontWeight'], color: t.colors.text, flex: 1 } as TextStyle,
      searchSection: { paddingHorizontal: t.spacing.lg, marginBottom: t.spacing.md } as ViewStyle,
      listContainer: { paddingHorizontal: t.spacing.lg, paddingBottom: t.spacing.xxxxl } as ViewStyle,
      restoreRow: {
        flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'center' as const,
        paddingVertical: t.spacing.xs, gap: t.spacing.xs, marginBottom: t.spacing.md,
        borderRadius: t.borderRadius.lg, borderWidth: 1, borderColor: t.colors.border, backgroundColor: t.colors.surface,
      } as ViewStyle,
      restoreText: { fontSize: t.fontSize.sm, color: theme.colors.primary, fontWeight: t.fontWeight.medium as TextStyle['fontWeight'] } as TextStyle,
    });
  });

  return (
    <View style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.headerBtn} accessibilityLabel="Go back">
          <Icon name="arrow-left" size={24} color={theme.colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Archived</Text>
      </View>

      <View style={styles.searchSection}>
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} placeholder="Search archived..." />
      </View>

      <FlatList
        data={archived}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <ApplicationCard application={item} />
            <Pressable style={styles.restoreRow} onPress={() => setRestoreId(item.id)}>
              <Icon name="archive-arrow-up" size={16} color={theme.colors.primary} />
              <Text style={styles.restoreText}>Restore</Text>
            </Pressable>
          </View>
        )}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <EmptyState
            icon="archive-outline"
            title="No Archived Applications"
            message={searchQuery ? 'No archived applications match your search.' : 'Archived applications will appear here.'}
          />
        }
        showsVerticalScrollIndicator={false}
      />

      <ConfirmDialog
        visible={restoreId !== null}
        title="Restore Application?"
        message="This application will be moved back to your active list."
        confirmText="Restore"
        cancelText="Cancel"
        onConfirm={handleRestore}
        onCancel={() => setRestoreId(null)}
        variant="info"
      />
    </View>
  );
};
