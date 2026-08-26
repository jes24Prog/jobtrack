import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { useTheme, Theme } from './ThemeContext';

type Styles = StyleSheet.NamedStyles<Record<string, unknown>>;

export function useThemedStyles<T extends Styles>(
  styleFactory: (theme: Theme) => T,
): T {
  const { theme } = useTheme();
  return useMemo(() => styleFactory(theme), [theme, styleFactory]);
}
