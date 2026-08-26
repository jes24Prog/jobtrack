import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, ViewStyle, Animated } from 'react-native';
import { useTheme } from '@theme/ThemeContext';

interface SkeletonLoaderProps {
  width: number | string;
  height: number;
  style?: ViewStyle;
  borderRadius?: number;
}

const AnimatedView = Animated.createAnimatedComponent(View);

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  width,
  height,
  style,
  borderRadius = 4,
}) => {
  const { theme } = useTheme();
  const pulseAnim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [pulseAnim]);

  return (
    <AnimatedView
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: theme.colors.skeleton,
          opacity: pulseAnim,
        },
        style,
      ]}
      accessibilityLabel="Loading"
      accessibilityRole="progressbar"
    />
  );
};

interface SkeletonTextProps {
  width?: number | string;
  height?: number;
  style?: ViewStyle;
}

export const SkeletonText: React.FC<SkeletonTextProps> = ({
  width = '100%',
  height = 14,
  style,
}) => {
  return <SkeletonLoader width={width} height={height} style={style} borderRadius={4} />;
};

interface SkeletonCardProps {
  style?: ViewStyle;
}

export const SkeletonCard: React.FC<SkeletonCardProps> = ({ style }) => {
  const { theme } = useTheme();

  return (
    <View
      style={[
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.borderRadius.lg,
          padding: theme.spacing.lg,
          ...theme.shadows.low,
        },
        style,
      ]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: theme.spacing.md }}>
        <SkeletonLoader width={48} height={48} borderRadius={24} />
        <View style={{ marginLeft: theme.spacing.md, flex: 1 }}>
          <SkeletonText width="60%" height={16} />
          <SkeletonText width="40%" height={12} style={{ marginTop: theme.spacing.sm }} />
        </View>
      </View>
      <SkeletonText width="100%" height={14} />
      <SkeletonText width="80%" height={14} style={{ marginTop: theme.spacing.sm }} />
    </View>
  );
};

interface SkeletonAvatarProps {
  size?: number;
  style?: ViewStyle;
}

export const SkeletonAvatar: React.FC<SkeletonAvatarProps> = ({
  size = 48,
  style,
}) => {
  return <SkeletonLoader width={size} height={size} borderRadius={size / 2} style={style} />;
};

interface SkeletonListProps {
  count?: number;
  style?: ViewStyle;
}

export const SkeletonList: React.FC<SkeletonListProps> = ({
  count = 5,
  style,
}) => {
  const { theme } = useTheme();

  return (
    <View style={style}>
      {Array.from({ length: count }).map((_, index) => (
        <View
          key={index}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: theme.spacing.md,
            borderBottomWidth: index < count - 1 ? StyleSheet.hairlineWidth : 0,
            borderBottomColor: theme.colors.borderLight,
          }}
        >
          <SkeletonLoader width={40} height={40} borderRadius={20} />
          <View style={{ marginLeft: theme.spacing.md, flex: 1 }}>
            <SkeletonText width="70%" height={14} />
            <SkeletonText width="45%" height={12} style={{ marginTop: theme.spacing.xs }} />
          </View>
        </View>
      ))}
    </View>
  );
};
