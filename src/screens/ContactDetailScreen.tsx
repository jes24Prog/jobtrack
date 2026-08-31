import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Linking,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemedStyles } from '@theme/styled';
import { Theme, useTheme } from '@theme/ThemeContext';
import { RootStackParamList } from '@navigation/types';
import { useContacts } from '@hooks/useContacts';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CompanyAvatar, EmptyState, AppCard, ConfirmDialog, Icon } from '@components';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'ContactDetail'>;

export const ContactDetailScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { contactId } = route.params;
  const { contacts, loadContacts, deleteContact } = useContacts();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const contact = contacts.find((c) => c.id === contactId);

  useEffect(() => {
    loadContacts();
  }, []);

  const handleDelete = useCallback(async () => {
    await deleteContact(contactId);
    navigation.goBack();
  }, [contactId, deleteContact, navigation]);

  const handleOpenUrl = useCallback((url: string) => {
    Linking.openURL(url);
  }, []);

  const styles = useThemedStyles((t: Theme) => {
    return StyleSheet.create({
      safeArea: { flex: 1, backgroundColor: t.colors.background } as ViewStyle,
      header: {
        flexDirection: 'row' as const, justifyContent: 'space-between' as const,
        alignItems: 'center' as const, paddingTop: insets.top + t.spacing.sm,
        paddingBottom: t.spacing.md, paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      headerActions: { flexDirection: 'row' as const, gap: t.spacing.sm } as ViewStyle,
      headerBtn: {
        width: 40, height: 40, borderRadius: 20, alignItems: 'center' as const,
        justifyContent: 'center' as const, backgroundColor: t.colors.surface,
        borderWidth: 1, borderColor: t.colors.border,
      } as ViewStyle,
      hero: { alignItems: 'center' as const, paddingVertical: t.spacing.xl } as ViewStyle,
      name: {
        fontSize: t.fontSize.xxl, fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text, marginTop: t.spacing.md,
      } as TextStyle,
      position: {
        fontSize: t.fontSize.md, color: t.colors.textSecondary, marginTop: t.spacing.xs,
      } as TextStyle,
      section: { paddingHorizontal: t.spacing.lg, marginBottom: t.spacing.xxl } as ViewStyle,
      sectionTitle: {
        fontSize: t.fontSize.xl, fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text, marginBottom: t.spacing.md,
      } as TextStyle,
      detailRow: {
        flexDirection: 'row' as const, alignItems: 'center' as const,
        paddingVertical: t.spacing.md,
        borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: t.colors.borderLight,
      } as ViewStyle,
      detailIcon: {
        width: 40, height: 40, borderRadius: 20, alignItems: 'center' as const,
        justifyContent: 'center' as const, backgroundColor: t.colors.borderLight,
        marginRight: t.spacing.md,
      } as ViewStyle,
      detailInfo: { flex: 1 } as ViewStyle,
      detailLabel: { fontSize: t.fontSize.xs, color: t.colors.textTertiary } as TextStyle,
      detailValue: {
        fontSize: t.fontSize.md, fontWeight: t.fontWeight.medium as TextStyle['fontWeight'], color: t.colors.text,
      } as TextStyle,
      linkValue: {
        fontSize: t.fontSize.md, fontWeight: t.fontWeight.medium as TextStyle['fontWeight'], color: theme.colors.primary,
      } as TextStyle,
      notesText: { fontSize: t.fontSize.md, color: t.colors.text, lineHeight: 22 } as TextStyle,
    });
  });

  if (!contact) {
    return (
      <View style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable style={styles.headerBtn} onPress={() => navigation.goBack()}>
            <Icon name="arrow-left" size={20} color={theme.colors.text} />
          </Pressable>
        </View>
        <EmptyState icon="account-off" title="Contact Not Found" message="This contact could not be found." />
      </View>
    );
  }

  return (
    <View style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable style={styles.headerBtn} onPress={() => navigation.goBack()} accessibilityLabel="Go back">
          <Icon name="arrow-left" size={20} color={theme.colors.text} />
        </Pressable>
        <View style={styles.headerActions}>
          <Pressable style={styles.headerBtn} onPress={() => navigation.navigate('EditContact', { contactId })} accessibilityLabel="Edit">
            <Icon name="pencil" size={20} color={theme.colors.textSecondary} />
          </Pressable>
          <Pressable style={styles.headerBtn} onPress={() => setShowDeleteDialog(true)} accessibilityLabel="Delete">
            <Icon name="delete" size={20} color={theme.colors.error} />
          </Pressable>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <CompanyAvatar name={contact.name} logo_uri={null} size="lg" />
          <Text style={styles.name}>{contact.name}</Text>
          {contact.position && <Text style={styles.position}>{contact.position}</Text>}
        </View>

        <View style={styles.section}>
          <AppCard variant="outlined" padding={0}>
            {contact.email && (
              <Pressable style={styles.detailRow} onPress={() => handleOpenUrl(`mailto:${contact.email}`)}>
                <View style={styles.detailIcon}><Icon name="email-outline" size={20} color={theme.colors.textSecondary} /></View>
                <View style={styles.detailInfo}>
                  <Text style={styles.detailLabel}>Email</Text>
                  <Text style={styles.linkValue}>{contact.email}</Text>
                </View>
                <Icon name="open-in-new" size={16} color={theme.colors.textTertiary} />
              </Pressable>
            )}
            {contact.phone && (
              <Pressable style={styles.detailRow} onPress={() => handleOpenUrl(`tel:${contact.phone}`)}>
                <View style={styles.detailIcon}><Icon name="phone-outline" size={20} color={theme.colors.textSecondary} /></View>
                <View style={styles.detailInfo}>
                  <Text style={styles.detailLabel}>Phone</Text>
                  <Text style={styles.linkValue}>{contact.phone}</Text>
                </View>
                <Icon name="open-in-new" size={16} color={theme.colors.textTertiary} />
              </Pressable>
            )}
            {contact.linkedin && (
              <Pressable style={styles.detailRow} onPress={() => handleOpenUrl(contact.linkedin!)}>
                <View style={styles.detailIcon}><Icon name="linkedin" size={20} color={theme.colors.textSecondary} /></View>
                <View style={styles.detailInfo}>
                  <Text style={styles.detailLabel}>LinkedIn</Text>
                  <Text style={styles.linkValue}>View Profile</Text>
                </View>
                <Icon name="open-in-new" size={16} color={theme.colors.textTertiary} />
              </Pressable>
            )}
            {contact.relationship && (
              <View style={styles.detailRow}>
                <View style={styles.detailIcon}><Icon name="account-group" size={20} color={theme.colors.textSecondary} /></View>
                <View style={styles.detailInfo}>
                  <Text style={styles.detailLabel}>Relationship</Text>
                  <Text style={styles.detailValue}>{contact.relationship}</Text>
                </View>
              </View>
            )}
          </AppCard>
        </View>

        {contact.notes && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Notes</Text>
            <AppCard variant="outlined" padding={16}>
              <Text style={styles.notesText}>{contact.notes}</Text>
            </AppCard>
          </View>
        )}
        <View style={{ height: 40 }} />
      </ScrollView>

      <ConfirmDialog
        visible={showDeleteDialog}
        title="Delete Contact?"
        message="Are you sure you want to delete this contact?"
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteDialog(false)}
        variant="danger"
      />
    </View>
  );
};
