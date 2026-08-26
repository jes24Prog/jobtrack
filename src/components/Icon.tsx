import React from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '@theme/ThemeContext';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
  style?: object;
}

export const Icon: React.FC<IconProps> = ({ name, size, color, style }) => {
  const { theme } = useTheme();

  return (
    <MaterialCommunityIcons
      name={name}
      size={size ?? theme.iconSize.md}
      color={color ?? theme.colors.textSecondary}
      style={style}
    />
  );
};
