import React, { useEffect, useRef } from 'react';
import {
  Modal,
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Animated,
} from 'react-native';
import { useThemedStyles } from '@theme/styled';
import { Theme } from '@theme/ThemeContext';

interface LoadingOverlayProps {
  visible: boolean;
  message?: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({
  visible,
  message,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, fadeAnim]);

  const styles = useThemedStyles((theme: Theme) => {
    return StyleSheet.create({
      backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: theme.colors.overlay,
        justifyContent: 'center' as const,
        alignItems: 'center' as const,
      } as ViewStyle,
      container: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.xl,
        paddingVertical: theme.spacing.xxl,
        paddingHorizontal: theme.spacing.xxxl,
        alignItems: 'center' as const,
        minWidth: 160,
        ...theme.shadows.high,
      } as ViewStyle,
      message: {
        fontSize: theme.fontSize.md,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.md,
        textAlign: 'center' as const,
        fontWeight: theme.fontWeight.medium as TextStyle['fontWeight'],
      } as TextStyle,
    });
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      accessibilityViewIsModal
    >
      <Animated.View style={[styles.backdrop, { opacity: fadeAnim }]}>
        <View style={styles.container}>
          <ActivityIndicator
            size="large"
            color="#4F46E5"
          />
          {message && <Text style={styles.message}>{message}</Text>}
        </View>
      </Animated.View>
    </Modal>
  );
};
