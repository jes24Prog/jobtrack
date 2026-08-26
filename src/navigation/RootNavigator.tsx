import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { MainTabNavigator } from './MainTabNavigator';
import { ApplicationDetailScreen } from '@screens/ApplicationDetailScreen';
import { CompanyDetailScreen } from '@screens/CompanyDetailScreen';
import { ContactDetailScreen } from '@screens/ContactDetailScreen';
import { InterviewDetailScreen } from '@screens/InterviewDetailScreen';
import { AddApplicationScreen } from '@screens/AddApplicationScreen';
import { EditApplicationScreen } from '@screens/EditApplicationScreen';
import { AddInterviewScreen } from '@screens/AddInterviewScreen';
import { AddTaskScreen } from '@screens/AddTaskScreen';
import { AddNoteScreen } from '@screens/AddNoteScreen';
import { AddCompanyScreen } from '@screens/AddCompanyScreen';
import { AddContactScreen } from '@screens/AddContactScreen';
import { AddOfferScreen } from '@screens/AddOfferScreen';
import { SettingsScreen } from '@screens/SettingsScreen';
import { SearchScreen } from '@screens/SearchScreen';
import { TagManagementScreen } from '@screens/TagManagementScreen';
import { StatusManagementScreen } from '@screens/StatusManagementScreen';
import { GoalsScreen } from '@screens/GoalsScreen';
import { ArchivedApplicationsScreen } from '@screens/ArchivedApplicationsScreen';
import { ImportExportScreen } from '@screens/ImportExportScreen';
import { BackupRestoreScreen } from '@screens/BackupRestoreScreen';
import { OnboardingScreen } from '@screens/OnboardingScreen';
import { useTheme } from '@theme/ThemeContext';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Main" component={MainTabNavigator} />
      <Stack.Screen
        name="ApplicationDetail"
        component={ApplicationDetailScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="CompanyDetail"
        component={CompanyDetailScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ContactDetail"
        component={ContactDetailScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="InterviewDetail"
        component={InterviewDetailScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AddApplication"
        component={AddApplicationScreen}
        options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
      />
      <Stack.Screen
        name="EditApplication"
        component={EditApplicationScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AddInterview"
        component={AddInterviewScreen}
        options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
      />
      <Stack.Screen
        name="AddTask"
        component={AddTaskScreen}
        options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
      />
      <Stack.Screen
        name="AddNote"
        component={AddNoteScreen}
        options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
      />
      <Stack.Screen
        name="AddCompany"
        component={AddCompanyScreen}
        options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
      />
      <Stack.Screen
        name="EditCompany"
        component={AddCompanyScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AddContact"
        component={AddContactScreen}
        options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
      />
      <Stack.Screen
        name="EditContact"
        component={AddContactScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AddOffer"
        component={AddOfferScreen}
        options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        options={{ animation: 'fade' }}
      />
      <Stack.Screen
        name="TagManagement"
        component={TagManagementScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="StatusManagement"
        component={StatusManagementScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Goals"
        component={GoalsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ArchivedApplications"
        component={ArchivedApplicationsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ImportExport"
        component={ImportExportScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="BackupRestore"
        component={BackupRestoreScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Onboarding"
        component={OnboardingScreen}
        options={{ animation: 'fade', gestureEnabled: false }}
      />
    </Stack.Navigator>
  );
};
