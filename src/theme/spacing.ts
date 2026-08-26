import { spacing } from './tokens';

type SpacingKey = keyof typeof spacing;

export const horizontal = (size: SpacingKey): number => spacing[size];

export const vertical = (size: SpacingKey): number => spacing[size];
