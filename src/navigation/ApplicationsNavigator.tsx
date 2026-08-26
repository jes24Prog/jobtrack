import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ApplicationsStackParamList } from './types';
import { ApplicationsScreen } from '@screens/ApplicationsScreen';
import { ApplicationDetailScreen } from '@screens/ApplicationDetailScreen';
import { AddApplicationScreen } from '@screens/AddApplicationScreen';
import { EditApplicationScreen } from '@screens/EditApplicationScreen';
import { CompanyDetailScreen } from '@screens/CompanyDetailScreen';
import { AddCompanyScreen } from '@screens/AddCompanyScreen';
import { ContactDetailScreen } from '@screens/ContactDetailScreen';
import { AddContactScreen } from '@screens/AddContactScreen';
import { AddInterviewScreen } from '@screens/AddInterviewScreen';
import { AddTaskScreen } from '@screens/AddTaskScreen';
import { AddNoteScreen } from '@screens/AddNoteScreen';
import { AddOfferScreen } from '@screens/AddOfferScreen';

const Stack = createNativeStackNavigator<ApplicationsStackParamList>();

export const ApplicationsNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ApplicationsList" component={ApplicationsScreen} />
      <Stack.Screen name="ApplicationDetail" component={ApplicationDetailScreen} />
      <Stack.Screen name="AddApplication" component={AddApplicationScreen} />
      <Stack.Screen name="EditApplication" component={EditApplicationScreen} />
      <Stack.Screen name="CompanyDetail" component={CompanyDetailScreen} />
      <Stack.Screen name="AddCompany" component={AddCompanyScreen} />
      <Stack.Screen name="EditCompany" component={AddCompanyScreen} />
      <Stack.Screen name="ContactDetail" component={ContactDetailScreen} />
      <Stack.Screen name="AddContact" component={AddContactScreen} />
      <Stack.Screen name="EditContact" component={AddContactScreen} />
      <Stack.Screen name="AddInterview" component={AddInterviewScreen} />
      <Stack.Screen name="AddTask" component={AddTaskScreen} />
      <Stack.Screen name="AddNote" component={AddNoteScreen} />
      <Stack.Screen name="AddOffer" component={AddOfferScreen} />
    </Stack.Navigator>
  );
};
