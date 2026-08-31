import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemedStyles } from '@theme/styled';
import { Theme, useTheme } from '@theme/ThemeContext';
import { RootStackParamList } from '@navigation/types';
import { useSettings } from '@hooks/useSettings';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppButton, Icon } from '@components';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;

const { width } = Dimensions.get('window');

interface OnboardingPage {
  icon: string;
  title: string;
  description: string;
  color: string;
}

const PAGES: OnboardingPage[] = [
  {
    icon: 'briefcase-outline',
    title: 'Track Applications',
    description: 'Keep all your job applications organized in one place. Track status, deadlines, and important details.',
    color: '#4F46E5',
  },
  {
    icon: 'calendar-check',
    title: 'Never Miss an Interview',
    description: 'Schedule interviews, set reminders, and prepare with checklists. Stay ahead of every opportunity.',
    color: '#10B981',
  },
  {
    icon: 'chart-line',
    title: 'Analyze Your Progress',
    description: 'Visualize your job search funnel, track metrics, and gain insights to improve your strategy.',
    color: '#F59E0B',
  },
];

export const OnboardingScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { updateSettings } = useSettings();
  const [currentPage, setCurrentPage] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  const handleScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentOffset = e.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffset / width);
    setCurrentPage(index);
  }, []);

  const handleNext = useCallback(() => {
    if (currentPage < PAGES.length - 1) {
      scrollRef.current?.scrollTo({ x: (currentPage + 1) * width, animated: true });
    } else {
      handleComplete();
    }
  }, [currentPage]);

  const handleSkip = useCallback(() => {
    handleComplete();
  }, []);

  const handleComplete = useCallback(async () => {
    await updateSettings({ onboarding_completed: true });
    navigation.replace('Main');
  }, [updateSettings, navigation]);

  const styles = useThemedStyles((t: Theme) => {
    return StyleSheet.create({
      safeArea: { flex: 1, backgroundColor: t.colors.background } as ViewStyle,
      skipBtn: {
        position: 'absolute' as const, top: insets.top + t.spacing.md,
        right: t.spacing.lg, padding: t.spacing.sm, zIndex: 10,
      } as ViewStyle,
      skipText: { fontSize: t.fontSize.md, color: theme.colors.textSecondary, fontWeight: t.fontWeight.medium as TextStyle['fontWeight'] } as TextStyle,
      scrollContent: { alignItems: 'center' as const } as ViewStyle,
      page: {
        width, flex: 1, alignItems: 'center' as const, justifyContent: 'center' as const,
        paddingHorizontal: t.spacing.xxxxl,
      } as ViewStyle,
      iconContainer: {
        width: 120, height: 120, borderRadius: 60, alignItems: 'center' as const,
        justifyContent: 'center' as const, marginBottom: t.spacing.xxxl,
      } as ViewStyle,
      pageTitle: {
        fontSize: t.fontSize.xxxxl, fontWeight: t.fontWeight.bold as TextStyle['fontWeight'],
        color: t.colors.text, textAlign: 'center' as const, marginBottom: t.spacing.lg,
      } as TextStyle,
      pageDescription: {
        fontSize: t.fontSize.lg, color: t.colors.textSecondary, textAlign: 'center' as const,
        lineHeight: 26,
      } as TextStyle,
      dotsContainer: {
        flexDirection: 'row' as const, justifyContent: 'center' as const,
        gap: t.spacing.sm, marginBottom: t.spacing.xxxl,
      } as ViewStyle,
      dot: {
        width: 8, height: 8, borderRadius: 4, backgroundColor: t.colors.border,
      } as ViewStyle,
      dotActive: { width: 24, backgroundColor: t.colors.primary } as ViewStyle,
      footer: {
        paddingHorizontal: t.spacing.xxl, paddingBottom: insets.bottom + t.spacing.xxl,
      } as ViewStyle,
      settingsSection: {
        marginTop: t.spacing.xxl, paddingHorizontal: t.spacing.lg,
      } as ViewStyle,
      settingsTitle: {
        fontSize: t.fontSize.lg, fontWeight: t.fontWeight.semibold as TextStyle['fontWeight'],
        color: t.colors.text, marginBottom: t.spacing.md, textAlign: 'center' as const,
      } as TextStyle,
    });
  });

  return (
    <View style={styles.safeArea}>
      <Pressable style={styles.skipBtn} onPress={handleSkip} accessibilityLabel="Skip onboarding">
        <Text style={styles.skipText}>Skip</Text>
      </Pressable>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        contentContainerStyle={styles.scrollContent}
      >
        {PAGES.map((page, index) => (
          <View key={index} style={styles.page}>
            <View style={[styles.iconContainer, { backgroundColor: page.color + '20' }]}>
              <Icon name={page.icon} size={56} color={page.color} />
            </View>
            <Text style={styles.pageTitle}>{page.title}</Text>
            <Text style={styles.pageDescription}>{page.description}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.dotsContainer}>
        {PAGES.map((_, index) => (
          <View key={index} style={[styles.dot, index === currentPage && styles.dotActive]} />
        ))}
      </View>

      <View style={styles.footer}>
        <AppButton
          title={currentPage === PAGES.length - 1 ? 'Get Started' : 'Next'}
          onPress={handleNext}
          variant="primary"
          fullWidth
          size="lg"
        />
      </View>
    </View>
  );
};
