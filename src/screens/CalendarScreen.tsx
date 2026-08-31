import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  Text,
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
import { CalendarStackParamList } from '@navigation/types';
import { useInterviews } from '@hooks/useInterviews';
import { useTasks } from '@hooks/useTasks';
import { useApplications } from '@hooks/useApplications';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Interview, Task } from '@types';
import { AppCard, EmptyState, Icon, FilterChip } from '@components';

type Nav = NativeStackNavigationProp<CalendarStackParamList, 'CalendarMain'>;

type ViewMode = 'month' | 'week' | 'agenda';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const getDaysInMonth = (year: number, month: number): number => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year: number, month: number): number => new Date(year, month, 1).getDay();
const isSameDay = (d1: Date, d2: Date): boolean =>
  d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();

export const CalendarScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { interviews, loadInterviews } = useInterviews();
  const { tasks, loadTasks } = useTasks();
  const { applications, loadApplications } = useApplications();

  const [viewMode, setViewMode] = useState<ViewMode>('month');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    loadInterviews();
    loadTasks();
    loadApplications({ is_archived: false });
  }, []);

  const calendarDays = useMemo(() => {
    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
    const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
    const days: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);
    return days;
  }, [currentYear, currentMonth]);

  const getEventsForDate = useCallback(
    (date: Date) => {
      const interviewEvents = interviews.filter((i) => isSameDay(new Date(i.date), date));
      const taskEvents = tasks.filter((t) => t.due_date && isSameDay(new Date(t.due_date), date));
      return [...interviewEvents.map((i) => ({ type: 'interview' as const, data: i })), ...taskEvents.map((t) => ({ type: 'task' as const, data: t }))];
    },
    [interviews, tasks],
  );

  const agendaItems = useMemo(() => {
    const items: { date: Date; events: ReturnType<typeof getEventsForDate> }[] = [];
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() + i);
      const events = getEventsForDate(d);
      if (events.length > 0) {
        items.push({ date: d, events });
      }
    }
    return items;
  }, [getEventsForDate]);

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const selectedDayEvents = getEventsForDate(selectedDate);

  const formatDate = (d: Date): string => `${MONTHS[d.getMonth()]} ${d.getDate()}`;

  const styles = useThemedStyles((t: Theme) => {
    return StyleSheet.create({
      safeArea: {
        flex: 1,
        backgroundColor: t.colors.background,
      } as ViewStyle,
      header: {
        flexDirection: 'row' as const,
        justifyContent: 'space-between' as const,
        alignItems: 'center' as const,
        paddingTop: insets.top + t.spacing.md,
        paddingBottom: t.spacing.md,
        paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      headerTitle: {
        fontSize: t.fontSize.xxxxl,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text,
      } as TextStyle,
      viewToggle: {
        flexDirection: 'row' as const,
        paddingHorizontal: t.spacing.lg,
        marginBottom: t.spacing.md,
        gap: t.spacing.sm,
      } as ViewStyle,
      monthNav: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        justifyContent: 'space-between' as const,
        paddingHorizontal: t.spacing.lg,
        marginBottom: t.spacing.md,
      } as ViewStyle,
      monthTitle: {
        fontSize: t.fontSize.xl,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text,
      } as TextStyle,
      navBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        backgroundColor: t.colors.surface,
        borderWidth: 1,
        borderColor: t.colors.border,
      } as ViewStyle,
      weekHeader: {
        flexDirection: 'row' as const,
        paddingHorizontal: t.spacing.lg,
        marginBottom: t.spacing.sm,
      } as ViewStyle,
      weekdayLabel: {
        flex: 1,
        textAlign: 'center' as const,
        fontSize: t.fontSize.xs,
        fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'],
        color: t.colors.textTertiary,
      } as TextStyle,
      calendarGrid: {
        flexDirection: 'row' as const,
        flexWrap: 'wrap' as const,
        paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      dayCell: {
        width: `${100 / 7}%` as unknown as number,
        aspectRatio: 1,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
      } as ViewStyle,
      dayText: {
        fontSize: t.fontSize.md,
        color: t.colors.text,
      } as TextStyle,
      dayTextToday: {
        color: t.colors.primary,
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
      } as TextStyle,
      daySelected: {
        backgroundColor: t.colors.primary,
        borderRadius: t.borderRadius.full,
        width: 36,
        height: 36,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
      } as ViewStyle,
      daySelectedText: {
        color: '#FFFFFF',
        fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
      } as TextStyle,
      dayDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: t.colors.primary,
        position: 'absolute' as const,
        bottom: 4,
      } as ViewStyle,
      eventsSection: {
        paddingHorizontal: t.spacing.lg,
        marginTop: t.spacing.lg,
      } as ViewStyle,
      eventsTitle: {
        fontSize: t.fontSize.lg,
        fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'],
        color: t.colors.text,
        marginBottom: t.spacing.md,
      } as TextStyle,
      eventCard: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        paddingVertical: t.spacing.md,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: t.colors.borderLight,
      } as ViewStyle,
      eventDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginRight: t.spacing.md,
      } as ViewStyle,
      eventInfo: {
        flex: 1,
      } as ViewStyle,
      eventTitle: {
        fontSize: t.fontSize.md,
        fontWeight: t.fontWeight.medium as TextStyle['fontWeight'],
        color: t.colors.text,
      } as TextStyle,
      eventTime: {
        fontSize: t.fontSize.sm,
        color: t.colors.textSecondary,
        marginTop: 2,
      } as TextStyle,
      agendaDate: {
        fontSize: t.fontSize.sm,
        fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'],
        color: t.colors.textSecondary,
        marginTop: t.spacing.lg,
        marginBottom: t.spacing.sm,
        paddingHorizontal: t.spacing.lg,
      } as TextStyle,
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
    });
  });

  return (
    <View style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Calendar</Text>
        <View style={styles.viewToggle}>
          {(['month', 'week', 'agenda'] as const).map((mode) => (
            <FilterChip
              key={mode}
              label={mode.charAt(0).toUpperCase() + mode.slice(1)}
              selected={viewMode === mode}
              onPress={() => setViewMode(mode)}
            />
          ))}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {viewMode !== 'agenda' && (
          <>
            <View style={styles.monthNav}>
              <Pressable style={styles.navBtn} onPress={prevMonth} accessibilityLabel="Previous month">
                <Icon name="chevron-left" size={20} color={theme.colors.text} />
              </Pressable>
              <Text style={styles.monthTitle}>{MONTHS[currentMonth]} {currentYear}</Text>
              <Pressable style={styles.navBtn} onPress={nextMonth} accessibilityLabel="Next month">
                <Icon name="chevron-right" size={20} color={theme.colors.text} />
              </Pressable>
            </View>

            <View style={styles.weekHeader}>
              {WEEKDAYS.map((day) => (
                <Text key={day} style={styles.weekdayLabel}>{day}</Text>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              {calendarDays.map((day, index) => {
                if (day === null) return <View key={`empty-${index}`} style={styles.dayCell} />;
                const date = new Date(currentYear, currentMonth, day);
                const isSelected = isSameDay(date, selectedDate);
                const isToday = isSameDay(date, new Date());
                const hasEvents = getEventsForDate(date).length > 0;

                return (
                  <Pressable
                    key={day}
                    style={styles.dayCell}
                    onPress={() => setSelectedDate(date)}
                  >
                    <View style={isSelected ? styles.daySelected : undefined}>
                      <Text
                        style={[
                          styles.dayText,
                          isToday && styles.dayTextToday,
                          isSelected && styles.daySelectedText,
                        ]}
                      >
                        {day}
                      </Text>
                    </View>
                    {hasEvents && !isSelected && <View style={styles.dayDot} />}
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.eventsSection}>
              <Text style={styles.eventsTitle}>{formatDate(selectedDate)}</Text>
              {selectedDayEvents.length === 0 ? (
                <Text style={{ color: theme.colors.textTertiary, fontSize: theme.fontSize.md }}>No events</Text>
              ) : (
                selectedDayEvents.map((event, idx) => (
                  <Pressable
                    key={event.type === 'interview' ? (event.data as Interview).id : `task-${(event.data as Task).id}`}
                    style={styles.eventCard}
                    onPress={() => {
                      if (event.type === 'interview') {
                        navigation.navigate('InterviewDetail', { interviewId: (event.data as Interview).id });
                      }
                    }}
                  >
                    <View style={[styles.eventDot, { backgroundColor: event.type === 'interview' ? theme.colors.warning : theme.colors.info }]} />
                    <View style={styles.eventInfo}>
                      <Text style={styles.eventTitle}>
                        {event.type === 'interview'
                          ? `${(event.data as Interview).type.replace('_', ' ')}`
                          : (event.data as Task).title}
                      </Text>
                      <Text style={styles.eventTime}>
                        {event.type === 'interview' ? (event.data as Interview).time : 'Task'}
                      </Text>
                    </View>
                    <Icon name="chevron-right" size={18} color={theme.colors.textTertiary} />
                  </Pressable>
                ))
              )}
            </View>
          </>
        )}

        {viewMode === 'agenda' && (
          <View style={{ paddingHorizontal: 16 }}>
            {agendaItems.length === 0 ? (
              <EmptyState icon="calendar-blank" title="No Upcoming Events" message="No interviews or tasks scheduled in the next 30 days." />
            ) : (
              agendaItems.map((item) => (
                <View key={item.date.toISOString()}>
                  <Text style={styles.agendaDate}>{formatDate(item.date)}</Text>
                  {item.events.map((event) => (
                    <Pressable
                      key={event.type === 'interview' ? (event.data as Interview).id : `task-${(event.data as Task).id}`}
                      style={styles.eventCard}
                      onPress={() => {
                        if (event.type === 'interview') {
                          navigation.navigate('InterviewDetail', { interviewId: (event.data as Interview).id });
                        }
                      }}
                    >
                      <View style={[styles.eventDot, { backgroundColor: event.type === 'interview' ? theme.colors.warning : theme.colors.info }]} />
                      <View style={styles.eventInfo}>
                        <Text style={styles.eventTitle}>
                          {event.type === 'interview'
                            ? `${(event.data as Interview).type.replace('_', ' ')}`
                            : (event.data as Task).title}
                        </Text>
                        <Text style={styles.eventTime}>
                          {event.type === 'interview' ? (event.data as Interview).time : 'Task'}
                        </Text>
                      </View>
                    </Pressable>
                  ))}
                </View>
              ))
            )}
          </View>
        )}
        <View style={{ height: 100 }} />
      </ScrollView>

      <Pressable
        style={styles.fab}
        onPress={() => navigation.navigate('AddInterview', {})}
        accessibilityLabel="Add interview"
        accessibilityRole="button"
      >
        <Icon name="plus" size={28} color="#FFFFFF" />
      </Pressable>
    </View>
  );
};
