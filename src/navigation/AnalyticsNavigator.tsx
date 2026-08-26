import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AnalyticsStackParamList } from './types';
import { AnalyticsScreen } from '@screens/AnalyticsScreen';
import { GoalsScreen } from '@screens/GoalsScreen';

const Stack = createNativeStackNavigator<AnalyticsStackParamList>();

export const AnalyticsNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AnalyticsMain" component={AnalyticsScreen} />
      <Stack.Screen name="Goals" component={GoalsScreen} />
    </Stack.Navigator>
  );
};
