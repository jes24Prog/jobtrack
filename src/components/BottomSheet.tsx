import React, { useCallback, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
  useDerivedValue,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import {
  Gesture,
  GestureDetector,
} from 'react-native-gesture-handler';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';
import { Icon } from './Icon';

interface AppBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const MAX_TRANSLATE_Y = -SCREEN_HEIGHT;
const SPRING_CONFIG = { damping: 50, stiffness: 500, mass: 3 };

export const AppBottomSheet: React.FC<AppBottomSheetProps> = ({
  visible,
  onClose,
  title,
  children,
}) => {
  const translateY = useSharedValue(SCREEN_HEIGHT);
  const context = useSharedValue(0);
  const isActive = useSharedValue(false);

  const closeSheet = useCallback(() => {
    onClose();
  }, [onClose]);

  const gesture = Gesture.Pan()
    .onStart(() => {
      context.value = translateY.value;
    })
    .onUpdate((event) => {
      translateY.value = Math.max(
        context.value + event.translationY,
        MAX_TRANSLATE_Y,
      );
    })
    .onEnd((event) => {
      if (event.translationY > 100 || event.velocityY > 500) {
        translateY.value = withSpring(SCREEN_HEIGHT, SPRING_CONFIG, () => {
          runOnJS(closeSheet)();
        });
      } else {
        translateY.value = withSpring(0, SPRING_CONFIG);
      }
    });

  const animatedStyles = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  const backdropAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateY.value,
      [MAX_TRANSLATE_Y, SCREEN_HEIGHT],
      [1, 0],
      Extrapolation.CLAMP,
    );
    return { opacity };
  });

  useEffect(() => {
    if (visible) {
      isActive.value = true;
      translateY.value = withSpring(0, SPRING_CONFIG);
    } else {
      translateY.value = withTiming(SCREEN_HEIGHT, { duration: 250 }, () => {
        isActive.value = false;
      });
    }
  }, [visible, translateY, isActive]);

  const styles = useThemedStyles((theme: Theme) => {
    return StyleSheet.create({
      backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: theme.colors.overlay,
      } as ViewStyle,
      container: {
        position: 'absolute' as const,
        bottom: 0,
        left: 0,
        right: 0,
        height: SCREEN_HEIGHT * 0.7,
        backgroundColor: theme.colors.surface,
        borderTopLeftRadius: theme.borderRadius.xl,
        borderTopRightRadius: theme.borderRadius.xl,
        paddingBottom: theme.spacing.xxxl,
      } as ViewStyle,
      handleContainer: {
        alignItems: 'center' as const,
        paddingVertical: theme.spacing.md,
      } as ViewStyle,
      handle: {
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: theme.colors.border,
      } as ViewStyle,
      header: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        justifyContent: 'space-between' as const,
        paddingHorizontal: theme.spacing.lg,
        paddingBottom: theme.spacing.md,
      } as ViewStyle,
      title: {
        fontSize: theme.fontSize.xl,
        fontWeight: theme.fontWeight.semibold as TextStyle['fontWeight'],
        color: theme.colors.text,
        flex: 1,
      } as TextStyle,
      closeButton: {
        padding: theme.spacing.xs,
        borderRadius: theme.borderRadius.md,
        marginLeft: theme.spacing.sm,
      } as ViewStyle,
      content: {
        flex: 1,
        paddingHorizontal: theme.spacing.lg,
      } as ViewStyle,
    });
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={closeSheet}
      accessibilityViewIsModal
    >
      <Pressable style={styles.backdrop} onPress={closeSheet}>
        <Animated.View style={backdropAnimatedStyle} />
      </Pressable>

      <GestureDetector gesture={gesture}>
        <Animated.View style={[styles.container, animatedStyles]}>
          <View style={styles.handleContainer}>
            <View style={styles.handle} />
          </View>

          {title && (
            <View style={styles.header}>
              <Text style={styles.title} numberOfLines={1}>
                {title}
              </Text>
              <Pressable
                onPress={closeSheet}
                style={styles.closeButton}
                accessibilityLabel="Close bottom sheet"
                accessibilityRole="button"
              >
                <Icon name="close" size={20} color="#94A3B8" />
              </Pressable>
            </View>
          )}

          <View style={styles.content}>{children}</View>
        </Animated.View>
      </GestureDetector>
    </Modal>
  );
};
