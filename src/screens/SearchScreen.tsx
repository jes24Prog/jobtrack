import React, { useState, useCallback, useRef, useEffect } from 'react';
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
import { RootStackParamList } from '@navigation/types';
import { useSearch } from '@hooks/useSearch';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Application } from '@types';
import { SearchBar, EmptyState, ApplicationCard, Icon, Divider } from '@components';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Search'>;

export const SearchScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { results, loading, query, history, search, clearSearch } = useSearch();
  const inputRef = useRef<{ focus: () => void } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const handleResultPress = useCallback(
    (app: Application) => {
      navigation.navigate('ApplicationDetail', { applicationId: app.id });
    },
    [navigation],
  );

  const handleHistoryPress = useCallback(
    (term: string) => {
      search(term);
    },
    [search],
  );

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
        flex: 1,
      } as TextStyle,
      searchSection: {
        paddingHorizontal: t.spacing.lg,
        marginBottom: t.spacing.lg,
      } as ViewStyle,
      resultsContainer: {
        flex: 1,
        paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      sectionTitle: {
        fontSize: t.fontSize.sm,
        fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'],
        color: theme.colors.textTertiary,
        textTransform: 'uppercase' as const,
        letterSpacing: 1,
        marginBottom: t.spacing.md,
      } as TextStyle,
      historyItem: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        paddingVertical: t.spacing.md,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: t.colors.borderLight,
      } as ViewStyle,
      historyIcon: {
        marginRight: t.spacing.md,
      } as ViewStyle,
      historyText: {
        flex: 1,
        fontSize: t.fontSize.md,
        color: t.colors.text,
      } as TextStyle,
      clearHistoryText: {
        fontSize: t.fontSize.sm,
        color: theme.colors.error,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
      } as TextStyle,
      resultCount: {
        fontSize: t.fontSize.sm,
        color: theme.colors.textSecondary,
        marginBottom: t.spacing.md,
      } as TextStyle,
    });
  });

  return (
    <View style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.headerBtn} accessibilityLabel="Go back">
          <Icon name="arrow-left" size={24} color={theme.colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Search</Text>
      </View>

      <View style={styles.searchSection}>
        <SearchBar
          value={query}
          onChangeText={search}
          placeholder="Search applications, companies, tags..."
          autoFocus
          onClear={clearSearch}
        />
      </View>

      <View style={styles.resultsContainer}>
        {query.length === 0 && history.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Recent Searches</Text>
            {history.map((term) => (
              <Pressable
                key={term}
                style={styles.historyItem}
                onPress={() => handleHistoryPress(term)}
              >
                <View style={styles.historyIcon}>
                  <Icon name="history" size={18} color={theme.colors.textTertiary} />
                </View>
                <Text style={styles.historyText}>{term}</Text>
                <Icon name="arrow-top-right" size={16} color={theme.colors.textTertiary} />
              </Pressable>
            ))}
          </>
        )}

        {query.length > 0 && (
          <>
            <Text style={styles.resultCount}>
              {results.length} result{results.length !== 1 ? 's' : ''} found
            </Text>
            <FlatList
              data={results}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <ApplicationCard
                  application={item}
                  onPress={() => handleResultPress(item)}
                />
              )}
              ListEmptyComponent={
                !loading ? (
                  <EmptyState
                    icon="magnify-close"
                    title="No Results"
                    message={`No results found for "${query}"`}
                  />
                ) : null
              }
              showsVerticalScrollIndicator={false}
            />
          </>
        )}

        {query.length === 0 && history.length === 0 && (
          <EmptyState
            icon="magnify"
            title="Search Your Applications"
            message="Search by job title, company name, location, or tags."
          />
        )}
      </View>
    </View>
  );
};
