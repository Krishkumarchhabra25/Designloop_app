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
import { GOOGLE_WEB_CLIENT_ID } from '@env'; 

export default function App() {
 const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const webClientId = GOOGLE_WEB_CLIENT_ID;
    console.log('GOOGLE_CLIENT_ID', webClientId);
    if (!webClientId) {
      console.warn('Missing GOOGLE_CLIENT_ID. Add it to .env or react-native config.');
    } else {
      GoogleSignin.configure({
        webClientId,
        offlineAccess: true,
      });
    }

    const timer = setTimeout(() => setShowSplash(false), 2000);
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
