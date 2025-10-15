import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AuthNavigator from './AuthNavigator';
import BottomTabNavigator from './BottomTabNavigator';
import { useAuth } from '../context/AuthContext';

const AppNavigation = () => {
  const { user ,loading  } = useAuth();

  
  console.log(' AppNavigation - user:', user);
  console.log(' Loading:', loading);


  if (user === undefined) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
<NavigationContainer>
  {user ? <BottomTabNavigator /> : <AuthNavigator />}
</NavigationContainer>
  );
};

export default AppNavigation;
