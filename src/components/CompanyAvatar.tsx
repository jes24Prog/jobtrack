import React from 'react';
import { View, Text, Image, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';

type AvatarSize = 'sm' | 'md' | 'lg';

interface CompanyAvatarProps {
  name: string;
  logo_uri: string | null;
  size?: AvatarSize;
}

const nameToColor = (name: string): string => {
  const palette = [
    '#4F46E5',
    '#0EA5E9',
    '#10B981',
    '#F59E0B',
    '#EF4444',
    '#8B5CF6',
    '#EC4899',
    '#14B8A6',
    '#F97316',
    '#6366F1',
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return palette[Math.abs(hash) % palette.length];
};

const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const getSizeConfig = (
  theme: Theme,
  size: AvatarSize,
): { dimension: number; fontSize: TextStyle['fontSize']; borderRadius: number } => {
  switch (size) {
    case 'sm':
      return { dimension: 36, fontSize: theme.fontSize.sm, borderRadius: 18 };
    case 'md':
      return { dimension: 48, fontSize: theme.fontSize.lg, borderRadius: 24 };
    case 'lg':
      return { dimension: 64, fontSize: theme.fontSize.xxl, borderRadius: 32 };
  }
};

export const CompanyAvatar: React.FC<CompanyAvatarProps> = ({
  name,
  logo_uri,
  size = 'md' as AvatarSize,
}) => {
  const styles = useThemedStyles((theme: Theme) => {
    const sConfig = getSizeConfig(theme, size);
    const bgColor = nameToColor(name);

    return StyleSheet.create({
      container: {
        width: sConfig.dimension,
        height: sConfig.dimension,
        borderRadius: sConfig.borderRadius,
        backgroundColor: bgColor,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        overflow: 'hidden' as const,
      } as ViewStyle,
      initials: {
        color: '#FFFFFF',
        fontSize: sConfig.fontSize,
        fontWeight: theme.fontWeight.semibold as TextStyle['fontWeight'],
        textAlign: 'center' as const,
      } as TextStyle,
      image: {
        width: sConfig.dimension,
        height: sConfig.dimension,
        borderRadius: sConfig.borderRadius,
      },
    });
  });

  return (
    <View
      style={styles.container}
      accessibilityLabel={`${name} avatar`}
      accessibilityRole="image"
    >
      {logo_uri ? (
        <Image
          source={{ uri: logo_uri }}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <Text style={styles.initials}>{getInitials(name)}</Text>
      )}
    </View>
  );
};
