import { Pressable, Text, useColorScheme, View, StyleSheet } from 'react-native';
import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  lightColors,
  darkColors,
  spacing,
  fontSize,
  fontWeight,
  borderRadius,
  elevation,
  iconSize,
  animation,
  LightColors,
  DarkColors,
} from './tokens';
import { lightShadows, darkShadows } from './shadows';
import { typography } from './typography';

type ThemeMode = 'light' | 'dark' | 'system';

export type ThemeColors = LightColors | DarkColors;

export interface Theme {
  colors: ThemeColors;
  spacing: typeof spacing;
  fontSize: typeof fontSize;
  fontWeight: typeof fontWeight;
  borderRadius: typeof borderRadius;
  elevation: typeof elevation;
  iconSize: typeof iconSize;
  animation: typeof animation;
  typography: typeof typography;
  shadows: typeof lightShadows;
  isDark: boolean;
}

const buildTheme = (isDark: boolean): Theme => ({
  colors: isDark ? darkColors : lightColors,
  spacing,
  fontSize,
  fontWeight,
  borderRadius,
  elevation,
  iconSize,
  animation,
  typography,
  shadows: isDark ? darkShadows : lightShadows,
  isDark,
});

export const lightTheme: Theme = buildTheme(false);
export const darkTheme: Theme = buildTheme(true);

interface ThemeContextValue {
  theme: Theme;
  mode: ThemeMode;
  isDark: boolean;
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: lightTheme,
  mode: 'system',
  isDark: false,
  setMode: () => {},
});

interface ThemeProviderProps {
  children: React.ReactNode;
  initialMode?: ThemeMode;
  onModeChange?: (mode: ThemeMode) => void;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialMode = 'system',
  onModeChange,
}) => {
  const systemScheme = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>(initialMode);

  const isDark = useMemo(() => {
    if (mode === 'system') {
      return systemScheme === 'dark';
    }
    return mode === 'dark';
  }, [mode, systemScheme]);

  const theme = useMemo(() => buildTheme(isDark), [isDark]);

  const setMode = useCallback(
    (newMode: ThemeMode) => {
      setModeState(newMode);
      onModeChange?.(newMode);
    },
    [onModeChange],
  );

  const value = useMemo(
    () => ({ theme, mode, isDark, setMode }),
    [theme, mode, isDark, setMode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeToggleProps {
  size?: number;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ size = 48 }) => {
  const { mode, isDark, setMode } = useTheme();

  const cycle = useCallback(() => {
    if (mode === 'light') {
      setMode('dark');
    } else if (mode === 'dark') {
      setMode('system');
    } else {
      setMode('light');
    }
  }, [mode, setMode]);

  const label = mode === 'system' ? (isDark ? '🌙' : '☀️') : isDark ? '🌙' : '☀️';

  const styles = useMemo(
    () =>
      StyleSheet.create({
        button: {
          width: size,
          height: size,
          borderRadius: size / 2,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: isDark ? darkColors.surfaceElevated : lightColors.borderLight,
        },
        text: {
          fontSize: size * 0.45,
        },
      }),
    [size, isDark],
  );

  return (
    <Pressable onPress={cycle} style={styles.button} accessibilityRole="button" accessibilityLabel="Toggle theme">
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
};
