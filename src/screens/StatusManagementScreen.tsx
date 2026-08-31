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
import { useStatuses } from '@hooks/useStatuses';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Status } from '@types';
import { EmptyState, ConfirmDialog, Icon } from '@components';

type Nav = NativeStackNavigationProp<MoreStackParamList, 'StatusManagement'>;

const STATUS_COLORS = ['#9CA3AF', '#60A5FA', '#34D399', '#FBBF24', '#A78BFA', '#10B981', '#EF4444', '#F97316', '#6B7280', '#EC4899'];

export const StatusManagementScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { statuses, loadStatuses, createStatus, updateStatus, deleteStatus } = useStatuses();
  const [newName, setNewName] = useState('');
  const [newColor, setNewColor] = useState(STATUS_COLORS[0]);
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editColor, setEditColor] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    loadStatuses();
  }, []);

  const handleCreate = useCallback(async () => {
    if (!newName.trim()) {
      Alert.alert('Error', 'Please enter a status name.');
      return;
    }
    const maxOrder = statuses.reduce((max, s) => Math.max(max, s.order), -1);
    await createStatus({
      name: newName.trim(),
      color: newColor,
      icon: 'circle',
      order: maxOrder + 1,
      is_custom: true,
      is_system: false,
    });
    setNewName('');
  }, [newName, newColor, statuses, createStatus]);

  const handleUpdate = useCallback(async () => {
    if (!editId || !editName.trim()) return;
    await updateStatus(editId, { name: editName.trim(), color: editColor });
    setEditId(null);
  }, [editId, editName, editColor, updateStatus]);

  const handleDelete = useCallback(async () => {
    if (deleteId) {
      const status = statuses.find((s) => s.id === deleteId);
      if (status?.is_system) {
        Alert.alert('Cannot Delete', 'System statuses cannot be deleted.');
        setDeleteId(null);
        return;
      }
      await deleteStatus(deleteId);
      setDeleteId(null);
    }
  }, [deleteId, statuses, deleteStatus]);

  const startEdit = (status: Status) => {
    if (status.is_system) {
      Alert.alert('Cannot Edit', 'System statuses cannot be edited.');
      return;
    }
    setEditId(status.id);
    setEditName(status.name);
    setEditColor(status.color);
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
      statusRow: {
        flexDirection: 'row' as const, alignItems: 'center' as const,
        paddingVertical: t.spacing.md, paddingHorizontal: t.spacing.md,
        marginBottom: t.spacing.sm, borderRadius: t.borderRadius.lg,
        backgroundColor: t.colors.surface, borderWidth: 1, borderColor: t.colors.border,
      } as ViewStyle,
      statusDot: { width: 12, height: 12, borderRadius: 6, marginRight: t.spacing.md } as ViewStyle,
      statusName: { flex: 1, fontSize: t.fontSize.md, fontWeight: t.fontWeight.medium as TextStyle['fontWeight'], color: t.colors.text } as TextStyle,
      systemBadge: {
        fontSize: t.fontSize.xs, color: theme.colors.textTertiary, backgroundColor: t.colors.borderLight,
        paddingHorizontal: t.spacing.sm, paddingVertical: 2, borderRadius: t.borderRadius.full,
        marginRight: t.spacing.sm,
      } as TextStyle,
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
        <Text style={styles.headerTitle}>Manage Statuses</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.addSection}>
          <View style={styles.inputRow}>
            <TextInput
              value={newName}
              onChangeText={setNewName}
              placeholder="New status name..."
              placeholderTextColor={theme.colors.textTertiary}
              style={[styles.editInput, { borderWidth: 1.5, borderColor: theme.colors.border }]}
            />
            <Pressable
              onPress={handleCreate}
              style={{ padding: theme.spacing.sm, backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius.lg }}
            >
              <Icon name="plus" size={20} color="#FFFFFF" />
            </Pressable>
          </View>
          <View style={styles.colorPicker}>
            {STATUS_COLORS.map((c) => (
              <Pressable
                key={c}
                style={[styles.colorDot, { backgroundColor: c }, newColor === c && styles.colorDotSelected]}
                onPress={() => setNewColor(c)}
              />
            ))}
          </View>
        </View>

        <FlatList
          data={statuses}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.statusRow}>
              <View style={[styles.statusDot, { backgroundColor: item.color }]} />
              {editId === item.id ? (
                <>
                  <TextInput value={editName} onChangeText={setEditName} style={styles.editInput} autoFocus />
                  <View style={styles.colorPicker}>
                    {STATUS_COLORS.slice(0, 5).map((c) => (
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
                  <Text style={styles.statusName}>{item.name}</Text>
                  {item.is_system && <Text style={styles.systemBadge}>System</Text>}
                  {!item.is_system && (
                    <>
                      <Pressable onPress={() => startEdit(item)} style={styles.iconBtn}>
                        <Icon name="pencil" size={18} color={theme.colors.textTertiary} />
                      </Pressable>
                      <Pressable onPress={() => setDeleteId(item.id)} style={styles.iconBtn}>
                        <Icon name="delete-outline" size={18} color={theme.colors.error} />
                      </Pressable>
                    </>
                  )}
                </>
              )}
            </View>
          )}
          ListEmptyComponent={
            <EmptyState icon="bookmark-off" title="No Statuses" message="Create statuses to track your application progress." />
          }
        />
      </View>

      <ConfirmDialog
        visible={deleteId !== null}
        title="Delete Status?"
        message="Applications using this status will need to be updated."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        variant="danger"
      />
    </View>
  );
};
