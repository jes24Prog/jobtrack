import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';
import { Icon } from './Icon';

interface TagSelectorProps {
  selectedTags: string[];
  availableTags: string[];
  onAdd: (tag: string) => void;
  onRemove: (tag: string) => void;
  onAddNew: (tag: string) => void;
}

const hexToRgba = (hex: string, alpha: number): string => {
  const hexClean = hex.replace('#', '');
  const r = parseInt(hexClean.substring(0, 2), 16);
  const g = parseInt(hexClean.substring(2, 4), 16);
  const b = parseInt(hexClean.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const TAG_PALETTE = [
  '#4F46E5', '#0EA5E9', '#10B981', '#F59E0B',
  '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6',
];

const getTagColor = (tag: string): string => {
  let hash = 0;
  for (let i = 0; i < tag.length; i++) {
    hash = tag.charCodeAt(i) + ((hash << 5) - hash);
  }
  return TAG_PALETTE[Math.abs(hash) % TAG_PALETTE.length];
};

export const TagSelector: React.FC<TagSelectorProps> = ({
  selectedTags,
  availableTags,
  onAdd,
  onRemove,
  onAddNew,
}) => {
  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const inputRef = useRef<TextInput>(null);

  const filteredTags = availableTags.filter(
    (tag) =>
      tag.toLowerCase().includes(query.toLowerCase()) &&
      !selectedTags.includes(tag),
  );

  const hasExactMatch = availableTags.some(
    (tag) => tag.toLowerCase() === query.toLowerCase(),
  );

  const handleSelectTag = useCallback(
    (tag: string) => {
      onAdd(tag);
      setQuery('');
      setShowDropdown(false);
      inputRef.current?.blur();
    },
    [onAdd],
  );

  const handleAddNewTag = useCallback(() => {
    if (query.trim()) {
      onAddNew(query.trim());
      setQuery('');
      setShowDropdown(false);
      inputRef.current?.blur();
    }
  }, [query, onAddNew]);

  const handleFocus = useCallback(() => {
    setShowDropdown(true);
  }, []);

  const handleBlur = useCallback(() => {
    globalThis.setTimeout(() => setShowDropdown(false), 150);
  }, []);

  const styles = useThemedStyles((theme: Theme) => {
    return StyleSheet.create({
      container: {
        marginBottom: theme.spacing.md,
      } as ViewStyle,
      label: {
        fontSize: theme.fontSize.sm,
        fontWeight: theme.fontWeight.medium as TextStyle['fontWeight'],
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.sm,
      } as TextStyle,
      selectedContainer: {
        flexDirection: 'row' as const,
        flexWrap: 'wrap' as const,
        marginBottom: theme.spacing.sm,
        gap: theme.spacing.xs,
      } as ViewStyle,
      tagPill: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        borderRadius: theme.borderRadius.full,
        paddingHorizontal: theme.spacing.sm,
        paddingVertical: theme.spacing.xs,
      } as ViewStyle,
      tagText: {
        fontSize: theme.fontSize.sm,
        fontWeight: theme.fontWeight.medium as TextStyle['fontWeight'],
        color: '#FFFFFF',
        marginRight: theme.spacing.xs,
      } as TextStyle,
      inputWrapper: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        borderWidth: 1.5,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.lg,
        backgroundColor: theme.colors.surface,
        paddingHorizontal: theme.spacing.md,
        minHeight: 44,
      } as ViewStyle,
      input: {
        flex: 1,
        fontSize: theme.fontSize.md,
        color: theme.colors.text,
        paddingVertical: theme.spacing.sm,
      },
      dropdown: {
        backgroundColor: theme.colors.surfaceElevated,
        borderRadius: theme.borderRadius.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
        marginTop: theme.spacing.xs,
        maxHeight: 180,
        ...theme.shadows.medium,
      } as ViewStyle,
      dropdownItem: {
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm + 2,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: theme.colors.borderLight,
      } as ViewStyle,
      dropdownText: {
        fontSize: theme.fontSize.md,
        color: theme.colors.text,
      } as TextStyle,
      addNewRow: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm + 2,
        backgroundColor: theme.colors.borderLight,
      } as ViewStyle,
      addNewText: {
        fontSize: theme.fontSize.md,
        color: theme.colors.primary,
        fontWeight: theme.fontWeight.medium as TextStyle['fontWeight'],
        marginLeft: theme.spacing.sm,
      } as TextStyle,
    });
  });

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Tags</Text>

      {selectedTags.length > 0 && (
        <View style={styles.selectedContainer}>
          {selectedTags.map((tag) => {
            const color = getTagColor(tag);
            return (
              <Pressable
                key={tag}
                onPress={() => onRemove(tag)}
                style={[
                  styles.tagPill,
                  {
                    backgroundColor: color,
                  },
                ]}
                accessibilityLabel={`Remove tag ${tag}`}
                accessibilityRole="button"
              >
                <Text style={styles.tagText}>{tag}</Text>
                <Icon name="close" size={14} color="#FFFFFF" />
              </Pressable>
            );
          })}
        </View>
      )}

      <View style={styles.inputWrapper}>
        <Icon name="tag" size={18} color="#94A3B8" />
        <TextInput
          ref={inputRef}
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            setShowDropdown(true);
          }}
          placeholder="Add a tag..."
          placeholderTextColor="#94A3B8"
          style={styles.input}
          onFocus={handleFocus}
          onBlur={handleBlur}
          accessibilityLabel="Tag search"
        />
      </View>

      {showDropdown && (query.length > 0 || filteredTags.length > 0) && (
        <View style={styles.dropdown}>
          <FlatList
            data={filteredTags}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => handleSelectTag(item)}
                style={styles.dropdownItem}
                accessibilityRole="button"
                accessibilityLabel={`Add tag ${item}`}
              >
                <Text style={styles.dropdownText}>{item}</Text>
              </Pressable>
            )}
            ListFooterComponent={
              query.length > 0 && !hasExactMatch ? (
                <Pressable
                  onPress={handleAddNewTag}
                  style={styles.addNewRow}
                  accessibilityRole="button"
                  accessibilityLabel={`Create new tag ${query}`}
                >
                  <Icon name="plus-circle" size={18} color="#4F46E5" />
                  <Text style={styles.addNewText}>
                    Create "{query}"
                  </Text>
                </Pressable>
              ) : null
            }
            showsVerticalScrollIndicator={false}
          />
        </View>
      )}
    </View>
  );
};
