import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { CourtsProvider } from './src/context/CourtsContext';
import CourtListScreen from './src/screens/CourtListScreen';
import CourtDetailScreen from './src/screens/CourtDetailScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <CourtsProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Stack.Navigator
          screenOptions={{
            headerTitleAlign: 'center',
          }}
        >
          <Stack.Screen
            name="Courts"
            component={CourtListScreen}
            options={{ title: 'Tennis Courts' }}
          />
          <Stack.Screen
            name="CourtDetail"
            component={CourtDetailScreen}
            options={({ route }) => ({
              title: route.params?.name || 'Court Details',
            })}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </CourtsProvider>
  );
}
