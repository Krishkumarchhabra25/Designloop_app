import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignInScreen from '../screens/auth/SigninScreen';
import PersonalScreen from '../screens/setup/PersonalScreen';
import DesignNicheScreen from '../screens/setup/DesignNicheScreen';
import AccountCompleteScreen from '../screens/setup/AccountCompleteScreen';
import useAccountProgress from '../hooks/useAccountProgress';

const Stack = createNativeStackNavigator();

const AuthNavigator = () => {
  const { step, loading } = useAccountProgress();

  if (loading) return null; // or a splash/loading screen

  let initialRouteName = 'SignIn';
  if (step === 1) initialRouteName = 'PersonalInfo';
  else if (step === 2) initialRouteName = 'DesignNiche';
  else if (step === 3) initialRouteName = 'AccountComplete';

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={initialRouteName}>
      <Stack.Screen name="SignIn" component={SignInScreen} />
      <Stack.Screen name="PersonalInfo" component={PersonalScreen} />
      <Stack.Screen name="DesignNiche" component={DesignNicheScreen} />
      <Stack.Screen name="AccountComplete" component={AccountCompleteScreen} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;
