import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, Pressable, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';
import { Application } from '@types';
import { CompanyRepository } from '@repositories';
import { AppCard } from './Card';
import { CompanyAvatar } from './CompanyAvatar';
import { StatusBadge } from './StatusBadge';
import { PriorityBadge } from './PriorityBadge';
import { Icon } from './Icon';

interface ApplicationCardProps {
  application: Application;
  onPress?: () => void;
  onStatusChange?: (status: string) => void;
  style?: ViewStyle;
}

const formatSalary = (min: number | null, max: number | null, currency: string): string | null => {
  if (!min && !max) return null;
  const formatNum = (n: number) => {
    if (n >= 1000) return `$${(n / 1000).toFixed(0)}k`;
    return `$${n}`;
  };
  if (min && max) return `${formatNum(min)} - ${formatNum(max)} ${currency}`;
  if (min) return `From ${formatNum(min)} ${currency}`;
  return `Up to ${formatNum(max!)} ${currency}`;
};

const formatDate = (date: Date | null): string | null => {
  if (!date) return null;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
};

export const ApplicationCard: React.FC<ApplicationCardProps> = ({
  application,
  onPress,
  onStatusChange,
  style,
}) => {
  const [companyName, setCompanyName] = useState<string>('Unknown');

  useEffect(() => {
    if (application.company_id) {
      CompanyRepository.getById(application.company_id).then((company) => {
        if (company) {
          setCompanyName(company.name);
        }
      });
    }
  }, [application.company_id]);

  const styles = useThemedStyles((theme: Theme) => {
    return StyleSheet.create({
      card: {
        marginBottom: theme.spacing.md,
      } as ViewStyle,
      topRow: {
        flexDirection: 'row' as const,
        alignItems: 'flex-start' as const,
        marginBottom: theme.spacing.md,
      } as ViewStyle,
      infoSection: {
        flex: 1,
        marginLeft: theme.spacing.md,
      } as ViewStyle,
      jobTitle: {
        fontSize: theme.fontSize.lg,
        fontWeight: theme.fontWeight.semibold as TextStyle['fontWeight'],
        color: theme.colors.text,
        marginBottom: 2,
      } as TextStyle,
      companyName: {
        fontSize: theme.fontSize.sm,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.xs,
      } as TextStyle,
      locationRow: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
      } as ViewStyle,
      locationText: {
        fontSize: theme.fontSize.xs,
        color: theme.colors.textTertiary,
        marginLeft: theme.spacing.xs,
      } as TextStyle,
      favoriteButton: {
        padding: theme.spacing.xs,
        marginLeft: theme.spacing.sm,
      } as ViewStyle,
      badgesRow: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        flexWrap: 'wrap' as const,
        gap: theme.spacing.xs,
        marginBottom: theme.spacing.md,
      } as ViewStyle,
      bottomRow: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        justifyContent: 'space-between' as const,
      } as ViewStyle,
      salary: {
        fontSize: theme.fontSize.sm,
        fontWeight: theme.fontWeight.semibold as TextStyle['fontWeight'],
        color: theme.colors.success,
      } as TextStyle,
      dateInfo: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
      } as ViewStyle,
      dateText: {
        fontSize: theme.fontSize.xs,
        color: theme.colors.textTertiary,
        marginLeft: theme.spacing.xs,
      } as TextStyle,
      healthIndicator: {
        width: 8,
        height: 8,
        borderRadius: 4,
      } as ViewStyle,
    });
  });

  const salary = formatSalary(
    application.salary_min,
    application.salary_max,
    application.currency,
  );

  const daysSinceApplied = application.applied_date
    ? Math.floor(
        (Date.now() - new Date(application.applied_date).getTime()) / (1000 * 60 * 60 * 24),
      )
    : null;

  const getHealthColor = (): string => {
    if (!daysSinceApplied) return '#F59E0B';
    if (daysSinceApplied <= 3) return '#10B981';
    if (daysSinceApplied <= 7) return '#F59E0B';
    return '#EF4444';
  };

  return (
    <AppCard
      variant="elevated"
      onPress={onPress}
      padding={16}
      style={[styles.card, style]}
    >
      <View style={styles.topRow}>
        <CompanyAvatar
          name={companyName}
          logo_uri={null}
          size="md"
        />
        <View style={styles.infoSection}>
          <Text style={styles.jobTitle} numberOfLines={1}>
            {application.job_title}
          </Text>
          <Text style={styles.companyName} numberOfLines={1}>
            {companyName}
          </Text>
          {application.location && (
            <View style={styles.locationRow}>
              <Icon name="map-marker-outline" size={12} color="#94A3B8" />
              <Text style={styles.locationText} numberOfLines={1}>
                {application.location}
              </Text>
            </View>
          )}
        </View>
        <Pressable
          onPress={() => {}}
          style={styles.favoriteButton}
          accessibilityLabel={
            application.is_favorite ? 'Remove from favorites' : 'Add to favorites'
          }
          accessibilityRole="button"
        >
          <Icon
            name={application.is_favorite ? 'star' : 'star-outline'}
            size={22}
            color={application.is_favorite ? '#F59E0B' : '#94A3B8'}
          />
        </Pressable>
      </View>

      <View style={styles.badgesRow}>
        <StatusBadge status={application.current_status} color="#4F46E5" />
        <PriorityBadge priority={application.priority} />
      </View>

      <View style={styles.bottomRow}>
        <View>
          {salary && <Text style={styles.salary}>{salary}</Text>}
          <View style={styles.dateInfo}>
            {application.applied_date && (
              <>
                <Icon name="calendar-outline" size={12} color="#94A3B8" />
                <Text style={styles.dateText}>
                  Applied {formatDate(new Date(application.applied_date))}
                </Text>
              </>
            )}
          </View>
        </View>
        <View
          style={[styles.healthIndicator, { backgroundColor: getHealthColor() }]}
          accessibilityLabel={`Application health: ${
            getHealthColor() === '#10B981' ? 'good' : getHealthColor() === '#F59E0B' ? 'needs attention' : 'stale'
          }`}
        />
      </View>
    </AppCard>
  );
};
