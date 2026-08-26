import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CalendarStackParamList } from './types';
import { CalendarScreen } from '@screens/CalendarScreen';
import { InterviewDetailScreen } from '@screens/InterviewDetailScreen';
import { AddInterviewScreen } from '@screens/AddInterviewScreen';
import { AddTaskScreen } from '@screens/AddTaskScreen';

const Stack = createNativeStackNavigator<CalendarStackParamList>();

export const CalendarNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CalendarMain" component={CalendarScreen} />
      <Stack.Screen name="InterviewDetail" component={InterviewDetailScreen} />
      <Stack.Screen name="AddInterview" component={AddInterviewScreen} />
      <Stack.Screen name="AddTask" component={AddTaskScreen} />
    </Stack.Navigator>
  );
};
