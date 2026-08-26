import { Platform, ViewStyle } from 'react-native';
import { elevation, lightColors, darkColors } from './tokens';

type ShadowLevel = keyof typeof elevation;

const buildShadow = (color: string, level: ShadowLevel): ViewStyle => {
  const e = elevation[level];

  if (Platform.OS === 'android') {
    return { elevation: e };
  }

  if (level === 'none') {
    return {
      shadowColor: 'transparent',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
    };
  }

  return {
    shadowColor: color,
    shadowOffset: { width: 0, height: e / 2 },
    shadowOpacity: Math.min(e / 16, 0.9),
    shadowRadius: e,
  };
};

export const lightShadows: Record<ShadowLevel, ViewStyle> = {
  none: buildShadow(lightColors.shadow, 'none'),
  low: buildShadow(lightColors.shadow, 'low'),
  medium: buildShadow(lightColors.shadow, 'medium'),
  high: buildShadow(lightColors.shadow, 'high'),
  highest: buildShadow(lightColors.shadow, 'highest'),
};

export const darkShadows: Record<ShadowLevel, ViewStyle> = {
  none: buildShadow(darkColors.shadow, 'none'),
  low: buildShadow(darkColors.shadow, 'low'),
  medium: buildShadow(darkColors.shadow, 'medium'),
  high: buildShadow(darkColors.shadow, 'high'),
  highest: buildShadow(darkColors.shadow, 'highest'),
};
