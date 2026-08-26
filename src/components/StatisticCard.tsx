import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { useTheme, Theme } from '@theme/ThemeContext';
import { Icon } from './Icon';
import { AppCard } from './Card';

interface Trend {
  value: number;
  direction: 'up' | 'down';
}

interface StatisticCardProps {
  title: string;
  value: string | number;
  icon?: string;
  color?: string;
  trend?: Trend;
  style?: ViewStyle;
}

export const StatisticCard: React.FC<StatisticCardProps> = ({
  title,
  value,
  icon,
  color,
  trend,
  style,
}) => {
  const { theme } = useTheme();
  const accentColor = color ?? theme.colors.primary;

  const styles = useThemedStyles((t: Theme) => {
    return StyleSheet.create({
      cardContent: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
      },
      leftSection: {
        flex: 1,
      },
      iconContainer: {
        width: 48,
        height: 48,
        borderRadius: t.borderRadius.lg,
        backgroundColor: accentColor + '20',
        alignItems: 'center',
        justifyContent: 'center',
      },
      title: {
        fontSize: t.fontSize.sm,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
        color: t.colors.textSecondary,
        marginBottom: t.spacing.xs,
      },
      value: {
        fontSize: t.fontSize.xxxl,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text,
      },
      trendContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: t.spacing.sm,
      },
      trendValue: {
        fontSize: t.fontSize.sm,
        fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'],
        marginLeft: t.spacing.xs,
      },
    });
  });

  return (
    <AppCard variant="elevated" padding={16} style={style}>
      <View style={styles.cardContent}>
        <View style={styles.leftSection}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.value}>{value}</Text>
          {trend && (
            <View style={styles.trendContainer}>
              <Icon
                name={trend.direction === 'up' ? 'trending-up' : 'trending-down'}
                size={16}
                color={trend.direction === 'up' ? '#10B981' : '#EF4444'}
              />
              <Text
                style={[
                  styles.trendValue,
                  {
                    color: trend.direction === 'up' ? '#10B981' : '#EF4444',
                  },
                ]}
              >
                {trend.direction === 'up' ? '+' : '-'}
                {trend.value}%
              </Text>
            </View>
          )}
        </View>
        {icon && (
          <View style={styles.iconContainer}>
            <Icon name={icon} size={24} color={accentColor} />
          </View>
        )}
      </View>
    </AppCard>
  );
};
