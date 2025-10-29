import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import AuthNavigator from './AuthNavigator';
import BottomTabNavigator from './BottomTabNavigator';

const AppNavigation = () => {
  const { user, loading } = useAuth();

  console.log('🧭 AppNavigation: user exists:', !!user);
  console.log('🧭 AppNavigation: accountSetupStep:', user?.accountSetupStep);
  console.log('🧭 AppNavigation: loading:', loading);

  // Show loader while checking initial auth state
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <ActivityIndicator size="large" color="#3A63F3" />
      </View>
    );
  }

  // Show Home only if setup is complete (step === 3)
  const isFullySetup = user?.accountSetupStep === 3;

  return (
    <NavigationContainer>
      {isFullySetup ? <BottomTabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

export default AppNavigation;