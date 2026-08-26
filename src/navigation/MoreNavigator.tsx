import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MoreStackParamList } from './types';
import { MoreScreen } from '@screens/MoreScreen';
import { SettingsScreen } from '@screens/SettingsScreen';
import { TagManagementScreen } from '@screens/TagManagementScreen';
import { StatusManagementScreen } from '@screens/StatusManagementScreen';
import { ArchivedApplicationsScreen } from '@screens/ArchivedApplicationsScreen';
import { ImportExportScreen } from '@screens/ImportExportScreen';
import { BackupRestoreScreen } from '@screens/BackupRestoreScreen';

const Stack = createNativeStackNavigator<MoreStackParamList>();

export const MoreNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MoreMain" component={MoreScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="TagManagement" component={TagManagementScreen} />
      <Stack.Screen name="StatusManagement" component={StatusManagementScreen} />
      <Stack.Screen name="ArchivedApplications" component={ArchivedApplicationsScreen} />
      <Stack.Screen name="ImportExport" component={ImportExportScreen} />
      <Stack.Screen name="BackupRestore" component={BackupRestoreScreen} />
    </Stack.Navigator>
  );
};
