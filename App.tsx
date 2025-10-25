import React, { useEffect, useState } from 'react';
import { View, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashScreen from './src/screens/splash/SplashScreen';
import AppNavigation from './src/navigation/AppNavigation';
import { AuthProvider } from './src/context/AuthContext';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

import { Provider as ReduxProvider } from "react-redux";
import {  QueryClientProvider } from "@tanstack/react-query";
import { store } from './src/store';
import { queryClient } from './src/queryClient';

export default function App() {
 const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Configure Google Sign-In once
    GoogleSignin.configure({
      webClientId: '720690295655-65t7rbhtr8o0b0ud7ha0t3imalu6n7mv.apps.googleusercontent.com',
      offlineAccess: true,
    });

    const timer = setTimeout(() => setShowSplash(false), 2000); // 2s splash
    return () => clearTimeout(timer);
  }, []);
  return (
<ReduxProvider store={store}>
      <QueryClientProvider client={queryClient}>
        <SafeAreaProvider>
          <StatusBar
            translucent
            backgroundColor="transparent"
            barStyle="light-content"
          />
          <AuthProvider>
            <View style={styles.container}>
              {showSplash ? <SplashScreen /> : <AppNavigation />}
            </View>
          </AuthProvider>
        </SafeAreaProvider>
      </QueryClientProvider>
    </ReduxProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mainApp: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
});
