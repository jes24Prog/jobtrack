import React, { useEffect, useState } from 'react';
import { StatusBar, ActivityIndicator, View, StyleSheet, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider, useTheme } from '@theme/ThemeContext';
import { RootNavigator } from '@navigation/RootNavigator';
import { runMigrations, seedDatabase, closeDatabase } from '@database';
import { useSettings } from '@hooks/useSettings';

function AppContent() {
  const { settings } = useSettings();
  const { theme } = useTheme();
  const isDark = settings?.theme === 'dark';

  return (
    <NavigationContainer>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={isDark ? theme.colors.background : theme.colors.background}
      />
      <RootNavigator />
    </NavigationContainer>
  );
}

function App() {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function initializeApp() {
      try {
        await runMigrations();
        await seedDatabase({ testData: __DEV__ });
        setIsReady(true);
      } catch (err: any) {
        console.error('Failed to initialize app:', err);
        setError('Failed to initialize the app: ' + (err?.message || String(err)));
      }
    }
    initializeApp();

    return () => {
      closeDatabase().catch(() => {});
    };
  }, []);

  if (error) {
    return (
      <View style={[styles.center, { backgroundColor: '#F8FAFC' }]}>
        <Text style={{ fontSize: 16, color: '#EF4444', textAlign: 'center', padding: 20 }}>
          {error}
        </Text>
      </View>
    );
  }

  if (!isReady) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
});

export default App;
