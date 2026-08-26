import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';
import { Icon } from './Icon';

interface TimelineEvent {
  id: string;
  title: string;
  subtitle?: string;
  date: string;
  icon?: string;
  color?: string;
  isLast?: boolean;
}

interface TimelineProps {
  events: TimelineEvent[];
}

export const Timeline: React.FC<TimelineProps> = ({ events }) => {
  const styles = useThemedStyles((theme: Theme) => {
    return StyleSheet.create({
      container: {
        paddingLeft: theme.spacing.md,
      } as ViewStyle,
      eventRow: {
        flexDirection: 'row' as const,
        minHeight: 80,
      } as ViewStyle,
      lineContainer: {
        width: 40,
        alignItems: 'center' as const,
      } as ViewStyle,
      dot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        zIndex: 1,
        borderWidth: 2,
        borderColor: '#FFFFFF',
      } as ViewStyle,
      line: {
        flex: 1,
        width: 2,
        backgroundColor: theme.colors.borderLight,
        marginTop: theme.spacing.xs,
      } as ViewStyle,
      contentContainer: {
        flex: 1,
        paddingBottom: theme.spacing.xl,
      } as ViewStyle,
      eventHeader: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        marginBottom: theme.spacing.xs,
      } as ViewStyle,
      eventIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        marginRight: theme.spacing.sm,
      } as ViewStyle,
      title: {
        fontSize: theme.fontSize.md,
        fontWeight: theme.fontWeight.semibold as TextStyle['fontWeight'],
        color: theme.colors.text,
        flex: 1,
      } as TextStyle,
      date: {
        fontSize: theme.fontSize.xs,
        color: theme.colors.textTertiary,
        fontWeight: theme.fontWeight.medium as TextStyle['fontWeight'],
      } as TextStyle,
      subtitle: {
        fontSize: theme.fontSize.sm,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.xs,
        lineHeight: 18,
      } as TextStyle,
    });
  });

  if (events.length === 0) {
    return null;
  }

  return (
    <View style={styles.container} accessibilityRole="list">
      {events.map((event, index) => {
        const color = event.color ?? '#4F46E5';
        const isLast = event.isLast ?? index === events.length - 1;
        const iconName = event.icon ?? 'circle';

        return (
          <View
            key={event.id}
            style={styles.eventRow}
            accessibilityRole="listitem"
          >
            <View style={styles.lineContainer}>
              <View
                style={[
                  styles.dot,
                  { backgroundColor: color },
                ]}
              />
              {!isLast && <View style={styles.line} />}
            </View>

            <View style={styles.contentContainer}>
              <View style={styles.eventHeader}>
                <View
                  style={[
                    styles.eventIcon,
                    { backgroundColor: color + '20' },
                  ]}
                >
                  <Icon name={iconName} size={16} color={color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.title}>{event.title}</Text>
                  <Text style={styles.date}>{event.date}</Text>
                </View>
              </View>
              {event.subtitle && (
                <Text style={styles.subtitle}>{event.subtitle}</Text>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
};
