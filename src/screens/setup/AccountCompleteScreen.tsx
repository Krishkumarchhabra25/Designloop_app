import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useNavigation, CommonActions } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import React, { useEffect } from 'react';
import { StatusBar, View, Text, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { BottomTabParamList } from '../../types/navigation';
import useAccountProgress from '../../hooks/useAccountProgress';
import { SafeAreaView } from 'react-native-safe-area-context';
import DesignLoop from '../../Components/common/SvgContainer/DesignLoop';
import SocialIconButton from '../../Components/common/SocialButtonIcon/SocialButton';
import styles from '../../Components/styles/AccountSetupStyles/CompleteNicheStyles';
import { useAuth } from '../../context/AuthContext';
import { useAccountCompleteViewModel } from './viewmodels/AccountCompleteViewModel';
import { useAppDispatch } from '../../hooks/hooks';
import {  updateAccountSetupStep } from '../../store/userSlice';

const AccountCompleteScreen = () => {
  const { clearStep } = useAccountProgress();
    const { completeSetup, isCompleting, completeError } = useAccountCompleteViewModel();
const { user, setUser } = useAuth()

    const dispatch = useAppDispatch()
  useEffect(() => {
    clearStep();
  }, []);


const handleContinue = async () => {
  try {
    await completeSetup(undefined, {
      onSuccess: async () => {
        await clearStep();

        dispatch(updateAccountSetupStep(3));

        if (user) {
            await setUser({
              ...user,
              accountSetupStep: 3,
              isAccountSetupComplete: true,
            });
          }


        console.log("🎉 Account setup complete — user updated to step 3");
      },
      onError: (err: any) => {
        const message =
          err?.response?.data?.message ||
          err?.message ||
          "Failed to complete setup";
        Alert.alert("Error", message);
      },
    });
  } catch (error) {
    console.error("⚠️ Error completing setup:", error);
  }
};





  return (
    <LinearGradient
      colors={['#9B84DF', '#698CFF', 'rgba(89, 132, 245, 0.96)', '#6F8DE7', '#9F84DA']}
      locations={[0, 0.1958, 0.4299, 0.7891, 0.9892]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <LinearGradient
        colors={['rgba(255,255,255,0)', '#FFFFFF']}
        locations={[0.3, 1]}
        style={StyleSheet.absoluteFill}

      />

      <SafeAreaView style={styles.safe}>
        <DesignLoop />

        <View style={styles.content}>
          <View style={styles.childcontent}>
            <Text style={styles.title}>Account Setup Complete!</Text>
            <Text style={styles.subtitle}>
              Your account setup is complete! You can now start exploring the Design Loop Community.
            </Text>
          </View>

          <View style={styles.buttonGroup}>
        <SocialIconButton
        text={isCompleting ? undefined : "Start Exploring"}
        useGradient
        onPress={handleContinue}
        disabled={isCompleting}
      />
      {isCompleting && <ActivityIndicator style={{ marginTop: 12 }} />}
    </View>

          <Text style={styles.terms}>Need help?</Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default AccountCompleteScreen;
