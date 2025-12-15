import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import CourtsListScreen from './src/screens/CourtsListScreen';
import CourtDetailScreen from './src/screens/CourtDetailScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="CourtsList"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#10B981',
              elevation: 0,
              shadowOpacity: 0,
              borderBottomWidth: 0,
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: '700',
              fontSize: 18,
              letterSpacing: 0.5,
            },
            headerShadowVisible: false,
          }}
        >
          <Stack.Screen
            name="CourtsList"
            component={CourtsListScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="CourtDetail"
            component={CourtDetailScreen}
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="light" />
    </>
  );
}

