import { StyleSheet } from 'react-native';
import { fontSize, fontWeight } from './tokens';

const lineHeightScale = 1.4;

const lh = (size: number) => Math.round(size * lineHeightScale);

export const typography = StyleSheet.create({
  heading1: {
    fontSize: fontSize.xxxxl,
    fontWeight: fontWeight.bold,
    lineHeight: lh(fontSize.xxxxl),
    letterSpacing: -0.5,
  },
  heading2: {
    fontSize: fontSize.xxxl,
    fontWeight: fontWeight.bold,
    lineHeight: lh(fontSize.xxxl),
    letterSpacing: -0.3,
  },
  heading3: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.semibold,
    lineHeight: lh(fontSize.xxl),
    letterSpacing: -0.2,
  },
  subtitle1: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.semibold,
    lineHeight: lh(fontSize.xl),
    letterSpacing: 0,
  },
  subtitle2: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    lineHeight: lh(fontSize.lg),
    letterSpacing: 0,
  },
  body1: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.regular,
    lineHeight: lh(fontSize.lg),
    letterSpacing: 0.1,
  },
  body2: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.regular,
    lineHeight: lh(fontSize.md),
    letterSpacing: 0.1,
  },
  body3: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.regular,
    lineHeight: lh(fontSize.sm),
    letterSpacing: 0.2,
  },
  caption: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.regular,
    lineHeight: lh(fontSize.xs),
    letterSpacing: 0.3,
  },
  overline: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    lineHeight: lh(fontSize.xs),
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  button: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    lineHeight: lh(fontSize.md),
    letterSpacing: 0.5,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    lineHeight: lh(fontSize.sm),
    letterSpacing: 0.2,
  },
});

export type TypographyStyle = keyof typeof typography;
