import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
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
import { ApplicationsStackParamList } from '@navigation/types';
import { useApplications } from '@hooks/useApplications';
import { useStatuses } from '@hooks/useStatuses';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Application } from '@types';
import {
  ApplicationCard,
  SearchBar,
  FilterChip,
  EmptyState,
  SkeletonCard,
  Icon,
  AppButton,
} from '@components';

type Nav = NativeStackNavigationProp<ApplicationsStackParamList, 'ApplicationsList'>;

type ViewMode = 'list' | 'kanban';
type FilterMode = 'all' | 'favorites' | 'active' | 'archived';

export const ApplicationsScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { applications, loading, loadApplications, loadStats } = useApplications();
  const { statuses, loadStatuses } = useStatuses();

  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [filter, setFilter] = useState<FilterMode>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortAsc, setSortAsc] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadStatuses();
    loadApplications({ is_archived: false });
  }, []);

  const filtered = useMemo(() => {
    let result = [...applications];

    switch (filter) {
      case 'favorites':
        result = result.filter((a) => a.is_favorite);
        break;
      case 'active':
        result = result.filter((a) => !a.is_archived);
        break;
      case 'archived':
        result = result.filter((a) => a.is_archived);
        break;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.job_title.toLowerCase().includes(q) ||
          a.location?.toLowerCase().includes(q) ||
          a.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }

    result.sort((a, b) => {
      const dateA = new Date(a.updated_at).getTime();
      const dateB = new Date(b.updated_at).getTime();
      return sortAsc ? dateA - dateB : dateB - dateA;
    });

    return result;
  }, [applications, filter, searchQuery, sortAsc]);

  const kanbanColumns = useMemo(() => {
    const columns: { status: string; color: string; apps: Application[] }[] = [];
    for (const s of statuses) {
      const apps = filtered.filter((a) => a.current_status === s.name);
      columns.push({ status: s.name, color: s.color, apps });
    }
    return columns;
  }, [statuses, filtered]);

  const styles = useThemedStyles((t: Theme) => {
    return StyleSheet.create({
      safeArea: {
        flex: 1,
        backgroundColor: t.colors.background,
      } as ViewStyle,
      container: {
        flex: 1,
      } as ViewStyle,
      header: {
        flexDirection: 'row' as const,
        justifyContent: 'space-between' as const,
        alignItems: 'center' as const,
        paddingTop: insets.top + t.spacing.md,
        paddingBottom: t.spacing.md,
        paddingHorizontal: t.spacing.lg,
        backgroundColor: t.colors.background,
      } as ViewStyle,
      headerTitle: {
        fontSize: t.fontSize.xxxxl,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text,
      } as TextStyle,
      headerActions: {
        flexDirection: 'row' as const,
        gap: t.spacing.sm,
      } as ViewStyle,
      iconBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        backgroundColor: t.colors.surface,
        borderWidth: 1,
        borderColor: t.colors.border,
      } as ViewStyle,
      searchSection: {
        paddingHorizontal: t.spacing.lg,
        marginBottom: t.spacing.md,
      } as ViewStyle,
      filterRow: {
        flexDirection: 'row' as const,
        paddingHorizontal: t.spacing.lg,
        marginBottom: t.spacing.md,
        flexWrap: 'wrap' as const,
      } as ViewStyle,
      viewToggle: {
        flexDirection: 'row' as const,
        borderRadius: t.borderRadius.lg,
        borderWidth: 1,
        borderColor: t.colors.border,
        overflow: 'hidden' as const,
        marginRight: t.spacing.sm,
      } as ViewStyle,
      toggleBtn: {
        paddingHorizontal: t.spacing.md,
        paddingVertical: t.spacing.xs,
        backgroundColor: t.colors.surface,
      } as ViewStyle,
      toggleBtnActive: {
        backgroundColor: t.colors.primary,
      } as ViewStyle,
      sortBtn: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        paddingHorizontal: t.spacing.md,
        paddingVertical: t.spacing.xs,
        borderRadius: t.borderRadius.lg,
        borderWidth: 1,
        borderColor: t.colors.border,
        backgroundColor: t.colors.surface,
      } as ViewStyle,
      sortText: {
        fontSize: t.fontSize.sm,
        color: t.colors.textSecondary,
        marginLeft: t.spacing.xs,
      } as TextStyle,
      listContainer: {
        paddingHorizontal: t.spacing.lg,
        paddingBottom: t.spacing.xxxxl,
      } as ViewStyle,
      kanbanScroll: {
        flex: 1,
      } as ViewStyle,
      kanbanColumn: {
        width: 280,
        paddingHorizontal: t.spacing.sm,
        paddingBottom: t.spacing.xxxxl,
      } as ViewStyle,
      kanbanHeader: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        paddingVertical: t.spacing.md,
        paddingHorizontal: t.spacing.sm,
      } as ViewStyle,
      kanbanDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginRight: t.spacing.sm,
      } as ViewStyle,
      kanbanTitle: {
        fontSize: t.fontSize.md,
        fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'],
        color: t.colors.text,
        flex: 1,
      } as TextStyle,
      kanbanCount: {
        fontSize: t.fontSize.sm,
        color: t.colors.textTertiary,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
      } as TextStyle,
      kanbanCard: {
        marginBottom: t.spacing.sm,
      } as ViewStyle,
      fab: {
        position: 'absolute' as const,
        bottom: t.spacing.xxl,
        right: t.spacing.xl,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: t.colors.primary,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        elevation: 6,
        shadowColor: t.colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      } as ViewStyle,
      loadingContainer: {
        paddingHorizontal: t.spacing.lg,
        paddingTop: t.spacing.lg,
      } as ViewStyle,
    });
  });

  return (
    <View style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Applications</Text>
        <View style={styles.headerActions}>
          <Pressable
            style={styles.iconBtn}
            onPress={() => navigation.navigate('AddApplication')}
            accessibilityLabel="Add application"
            accessibilityRole="button"
          >
            <Icon name="plus" size={20} color={theme.colors.primary} />
          </Pressable>
        </View>
      </View>

      <View style={styles.searchSection}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search applications..."
        />
      </View>

      <View style={styles.filterRow}>
        <View style={styles.viewToggle}>
          <Pressable
            style={[styles.toggleBtn, viewMode === 'list' && styles.toggleBtnActive]}
            onPress={() => setViewMode('list')}
            accessibilityLabel="List view"
            accessibilityRole="button"
          >
            <Icon name="view-list" size={18} color={viewMode === 'list' ? '#FFFFFF' : theme.colors.textSecondary} />
          </Pressable>
          <Pressable
            style={[styles.toggleBtn, viewMode === 'kanban' && styles.toggleBtnActive]}
            onPress={() => setViewMode('kanban')}
            accessibilityLabel="Kanban view"
            accessibilityRole="button"
          >
            <Icon name="view-column" size={18} color={viewMode === 'kanban' ? '#FFFFFF' : theme.colors.textSecondary} />
          </Pressable>
        </View>

        <FilterChip label="All" selected={filter === 'all'} onPress={() => setFilter('all')} />
        <FilterChip label="Favorites" selected={filter === 'favorites'} onPress={() => setFilter('favorites')} />
        <FilterChip label="Active" selected={filter === 'active'} onPress={() => setFilter('active')} />
        <FilterChip label="Archived" selected={filter === 'archived'} onPress={() => setFilter('archived')} />

        <Pressable
          style={styles.sortBtn}
          onPress={() => setSortAsc((prev) => !prev)}
          accessibilityLabel="Toggle sort order"
          accessibilityRole="button"
        >
          <Icon name={sortAsc ? 'sort-ascending' : 'sort-descending'} size={16} color={theme.colors.textSecondary} />
          <Text style={styles.sortText}>{sortAsc ? 'Oldest' : 'Newest'}</Text>
        </Pressable>
      </View>

      {loading && !refreshing ? (
        <View style={styles.loadingContainer}>
          <SkeletonCard />
          <SkeletonCard style={{ marginTop: theme.spacing.md }} />
          <SkeletonCard style={{ marginTop: theme.spacing.md }} />
        </View>
      ) : viewMode === 'list' ? (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={{ paddingHorizontal: theme.spacing.lg }}>
              <ApplicationCard
                application={item}
                onPress={() => navigation.navigate('ApplicationDetail', { applicationId: item.id })}
              />
            </View>
          )}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
            <EmptyState
              icon="briefcase-outline"
              title="No Applications"
              message={searchQuery ? 'No applications match your search.' : 'Start by adding your first application.'}
              actionTitle={searchQuery ? undefined : 'Add Application'}
              onAction={searchQuery ? undefined : () => navigation.navigate('AddApplication')}
            />
          }
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.kanbanScroll}>
          {kanbanColumns.map((col) => (
            <View key={col.status} style={styles.kanbanColumn}>
              <View style={styles.kanbanHeader}>
                <View style={[styles.kanbanDot, { backgroundColor: col.color }]} />
                <Text style={styles.kanbanTitle}>{col.status}</Text>
                <Text style={styles.kanbanCount}>{col.apps.length}</Text>
              </View>
              {col.apps.map((app) => (
                <View key={app.id} style={styles.kanbanCard}>
                  <ApplicationCard
                    application={app}
                    onPress={() => navigation.navigate('ApplicationDetail', { applicationId: app.id })}
                  />
                </View>
              ))}
            </View>
          ))}
        </ScrollView>
      )}

      <Pressable
        style={styles.fab}
        onPress={() => navigation.navigate('AddApplication')}
        accessibilityLabel="Add new application"
        accessibilityRole="button"
      >
        <Icon name="plus" size={28} color="#FFFFFF" />
      </Pressable>
    </View>
  );
};
