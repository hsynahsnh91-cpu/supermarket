// App.tsx
import React from 'react';
import { StatusBar } from 'react-native';
import { AppNavigator } from './src/navigation/AppNavigator';
import { colors } from './src/constants/theme';

export default function App() {
  return (
    <>
      <StatusBar
        backgroundColor={colors.primary}
        barStyle="light-content"
      />
      <AppNavigator />
    </>
  );
}