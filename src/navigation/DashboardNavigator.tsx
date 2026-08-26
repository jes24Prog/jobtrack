import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DashboardStackParamList } from './types';
import { DashboardScreen } from '@screens/DashboardScreen';
import { ApplicationDetailScreen } from '@screens/ApplicationDetailScreen';
import { CompanyDetailScreen } from '@screens/CompanyDetailScreen';
import { InterviewDetailScreen } from '@screens/InterviewDetailScreen';
import { AddApplicationScreen } from '@screens/AddApplicationScreen';
import { AddInterviewScreen } from '@screens/AddInterviewScreen';
import { AddTaskScreen } from '@screens/AddTaskScreen';

const Stack = createNativeStackNavigator<DashboardStackParamList>();

export const DashboardNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DashboardMain" component={DashboardScreen} />
      <Stack.Screen name="ApplicationDetail" component={ApplicationDetailScreen} />
      <Stack.Screen name="CompanyDetail" component={CompanyDetailScreen} />
      <Stack.Screen name="InterviewDetail" component={InterviewDetailScreen} />
      <Stack.Screen name="AddApplication" component={AddApplicationScreen} />
      <Stack.Screen name="AddInterview" component={AddInterviewScreen} />
      <Stack.Screen name="AddTask" component={AddTaskScreen} />
    </Stack.Navigator>
  );
};
