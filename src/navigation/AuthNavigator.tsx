import React, { useEffect, useState, useRef } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import SignInScreen from '../screens/auth/SigninScreen';
import PersonalScreen from '../screens/setup/PersonalScreen';
import DesignNicheScreen from '../screens/setup/DesignNicheScreen';
import AccountCompleteScreen from '../screens/setup/AccountCompleteScreen';
import useAccountProgress from '../hooks/useAccountProgress';
import { useAuth } from '../context/AuthContext';

const Stack = createNativeStackNavigator();

const AuthNavigator = () => {
  const { step, loading: stepLoading } = useAccountProgress();
  const { user } = useAuth();
  const [initialRoute, setInitialRoute] = useState<string | null>(null);
  const hasInitialized = useRef(false);

  // Only calculate initial route once on mount
  useEffect(() => {
    if (stepLoading || hasInitialized.current) return;

    // No user = always sign in
    if (!user) {
      console.log('📍 AuthNavigator: No user -> SignIn');
      setInitialRoute('SignIn');
      hasInitialized.current = true;
      return;
    }

    // Determine step: prioritize backend data, fallback to AsyncStorage
    const currentStep = user.accountSetupStep ?? step ?? 0;
    
    console.log('📍 AuthNavigator: user.accountSetupStep:', user.accountSetupStep);
    console.log('📍 AuthNavigator: AsyncStorage step:', step);
    console.log('📍 AuthNavigator: final step:', currentStep);

    const routeMap: Record<number, string> = {
      0: 'PersonalInfo',
      1: 'DesignNiche',
      2: 'AccountComplete',
    };

    const route = routeMap[currentStep] || 'SignIn';
    console.log('📍 AuthNavigator: routing to:', route);
    setInitialRoute(route);
    hasInitialized.current = true;
  }, [step, stepLoading, user]);

  if (stepLoading || initialRoute === null) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <ActivityIndicator size="large" color="#3A63F3" />
      </View>
    );
  }

  return (
    <Stack.Navigator 
      screenOptions={{ headerShown: false }} 
      initialRouteName={initialRoute}
    >
      <Stack.Screen name="SignIn" component={SignInScreen} />
      <Stack.Screen name="PersonalInfo" component={PersonalScreen} />
      <Stack.Screen name="DesignNiche" component={DesignNicheScreen} />
      <Stack.Screen name="AccountComplete" component={AccountCompleteScreen} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;