import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TextInput,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemedStyles } from '@theme/styled';
import { Theme, useTheme } from '@theme/ThemeContext';
import { MoreStackParamList } from '@navigation/types';
import { useTags } from '@hooks/useTags';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Tag } from '@types';
import { EmptyState, ConfirmDialog, AppButton, Icon, AppCard } from '@components';

type Nav = NativeStackNavigationProp<MoreStackParamList, 'TagManagement'>;

const TAG_COLORS = ['#4F46E5', '#0EA5E9', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6', '#F97316', '#6366F1'];

export const TagManagementScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { tags, loadTags, createTag, updateTag, deleteTag } = useTags();
  const [newName, setNewName] = useState('');
  const [newColor, setNewColor] = useState(TAG_COLORS[0]);
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editColor, setEditColor] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    loadTags();
  }, []);

  const handleCreate = useCallback(async () => {
    if (!newName.trim()) {
      Alert.alert('Error', 'Please enter a tag name.');
      return;
    }
    if (tags.some((t) => t.name.toLowerCase() === newName.trim().toLowerCase())) {
      Alert.alert('Error', 'A tag with this name already exists.');
      return;
    }
    await createTag({ name: newName.trim(), color: newColor });
    setNewName('');
  }, [newName, newColor, tags, createTag]);

  const handleUpdate = useCallback(async () => {
    if (!editId || !editName.trim()) return;
    await updateTag(editId, { name: editName.trim(), color: editColor });
    setEditId(null);
  }, [editId, editName, editColor, updateTag]);

  const handleDelete = useCallback(async () => {
    if (deleteId) {
      await deleteTag(deleteId);
      setDeleteId(null);
    }
  }, [deleteId, deleteTag]);

  const startEdit = (tag: Tag) => {
    setEditId(tag.id);
    setEditName(tag.name);
    setEditColor(tag.color);
  };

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
      addSection: { marginBottom: t.spacing.xl } as ViewStyle,
      inputRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: t.spacing.sm } as ViewStyle,
      colorPicker: { flexDirection: 'row' as const, gap: t.spacing.sm, marginTop: t.spacing.sm, flexWrap: 'wrap' as const } as ViewStyle,
      colorDot: { width: 28, height: 28, borderRadius: 14, borderWidth: 2, borderColor: 'transparent' } as ViewStyle,
      colorDotSelected: { borderColor: t.colors.text, borderWidth: 3 } as ViewStyle,
      tagRow: {
        flexDirection: 'row' as const, alignItems: 'center' as const,
        paddingVertical: t.spacing.md, paddingHorizontal: t.spacing.md,
        marginBottom: t.spacing.sm, borderRadius: t.borderRadius.lg,
        backgroundColor: t.colors.surface, borderWidth: 1, borderColor: t.colors.border,
      } as ViewStyle,
      tagDot: { width: 12, height: 12, borderRadius: 6, marginRight: t.spacing.md } as ViewStyle,
      tagName: { flex: 1, fontSize: t.fontSize.md, fontWeight: t.fontWeight.medium as TextStyle['fontWeight'], color: t.colors.text } as TextStyle,
      editInput: {
        flex: 1, borderWidth: 1.5, borderColor: t.colors.primary, borderRadius: t.borderRadius.md,
        paddingHorizontal: t.spacing.sm, paddingVertical: t.spacing.xs, fontSize: t.fontSize.md, color: t.colors.text,
        backgroundColor: t.colors.surface,
      } as TextStyle,
      iconBtn: { padding: t.spacing.sm } as ViewStyle,
    });
  });

  return (
    <View style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.headerBtn} accessibilityLabel="Go back">
          <Icon name="arrow-left" size={24} color={theme.colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Manage Tags</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.addSection}>
          <View style={styles.inputRow}>
            <TextInput
              value={newName}
              onChangeText={setNewName}
              placeholder="New tag name..."
              placeholderTextColor={theme.colors.textTertiary}
              style={[styles.editInput, { borderWidth: 1.5, borderColor: theme.colors.border }]}
            />
            <AppButton title="Add" onPress={handleCreate} variant="primary" size="sm" />
          </View>
          <View style={styles.colorPicker}>
            {TAG_COLORS.map((c) => (
              <Pressable
                key={c}
                style={[styles.colorDot, { backgroundColor: c }, newColor === c && styles.colorDotSelected]}
                onPress={() => setNewColor(c)}
              />
            ))}
          </View>
        </View>

        <FlatList
          data={tags}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.tagRow}>
              <View style={[styles.tagDot, { backgroundColor: item.color }]} />
              {editId === item.id ? (
                <>
                  <TextInput
                    value={editName}
                    onChangeText={setEditName}
                    style={styles.editInput}
                    autoFocus
                  />
                  <View style={styles.colorPicker}>
                    {TAG_COLORS.slice(0, 5).map((c) => (
                      <Pressable
                        key={c}
                        style={[styles.colorDot, { backgroundColor: c, width: 20, height: 20, borderRadius: 10 }, editColor === c && styles.colorDotSelected]}
                        onPress={() => setEditColor(c)}
                      />
                    ))}
                  </View>
                  <Pressable onPress={handleUpdate} style={styles.iconBtn}>
                    <Icon name="check" size={20} color={theme.colors.success} />
                  </Pressable>
                  <Pressable onPress={() => setEditId(null)} style={styles.iconBtn}>
                    <Icon name="close" size={20} color={theme.colors.textTertiary} />
                  </Pressable>
                </>
              ) : (
                <>
                  <Text style={styles.tagName}>{item.name}</Text>
                  <Pressable onPress={() => startEdit(item)} style={styles.iconBtn}>
                    <Icon name="pencil" size={18} color={theme.colors.textTertiary} />
                  </Pressable>
                  <Pressable onPress={() => setDeleteId(item.id)} style={styles.iconBtn}>
                    <Icon name="delete-outline" size={18} color={theme.colors.error} />
                  </Pressable>
                </>
              )}
            </View>
          )}
          ListEmptyComponent={
            <EmptyState icon="tag-off" title="No Tags" message="Create tags to organize your applications." />
          }
        />
      </View>

      <ConfirmDialog
        visible={deleteId !== null}
        title="Delete Tag?"
        message="This tag will be removed from all applications."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        variant="danger"
      />
    </View>
  );
};
