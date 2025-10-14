import React from 'react';
import { StyleSheet, Text, View, StatusBar, Alert } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import DesignLoop from '../../Components/common/SvgContainer/DesignLoop';
import SocialIconButton from '../../Components/common/SocialButtonIcon/SocialButton';
import AppleIcon from '../../Components/common/SvgContainer/AppleIcon';
import GoogleIcon from '../../Components/common/SvgContainer/GoogleIcon';
import { SafeAreaView } from 'react-native-safe-area-context';

import auth from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

export const _signInWithGoogle = async () => {
  try {
    // Configure Google Sign-In
    GoogleSignin.configure({
      offlineAccess: false,
      webClientId: '720690295655-65t7rbhtr8o0b0ud7ha0t3imalu6n7mv.apps.googleusercontent.com', // Replace with your Firebase Web Client ID
      scopes: ['profile', 'email'],
    });

    // Ensure Google Play Services are available
    await GoogleSignin.hasPlayServices();

    // Sign in with Google
    const signInResult = await GoogleSignin.signIn();

    // Get idToken from signInResult
    const idToken = signInResult.data?.idToken;
    if (!idToken) throw new Error('No ID token returned from Google');

    // Create Firebase credential and sign in
    const googleCredential = auth.GoogleAuthProvider.credential(idToken);
    const userCredential = await auth().signInWithCredential(googleCredential);

    // Return Firebase user
    return userCredential.user;
  } catch (error: any) {
    console.log('=> Google Sign In Error', error);
    return null;
  }
};

export default function SignInScreen() {
 const handleGoogleLogin = async () => {
  _signInWithGoogle().then(user => {
    if (user) {
      console.log('Firebase user =>', user);
      Alert.alert('Welcome', `Hello ${user.displayName || 'User'}`);
    } else {
      console.log('Google Sign-In failed');
      Alert.alert('Login Failed', 'Unable to sign in with Google.');
    }
  });
};


  const handleAppleLogin = () => {
    console.log('Apple Login clicked');
  };

  return (
    <LinearGradient
      colors={['#9B84DF', '#698CFF', 'rgba(89,132,245,0.96)', '#6F8DE7', '#9F84DA']}
      locations={[0, 0.2, 0.43, 0.79, 0.99]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.container}
    >
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <LinearGradient colors={['rgba(255,255,255,0)', '#FFFFFF']} locations={[0.3, 1]} style={StyleSheet.absoluteFill} />
      <SafeAreaView style={styles.safe}>
        <DesignLoop />
        <View style={styles.content}>
          <View style={styles.childcontent}>
            <Text style={styles.title}>Design Loop</Text>
            <Text style={styles.subtitle}>Share. Grow. Collaborate</Text>
          </View>
          <Text style={styles.prompt}>Sign in to Get Started</Text>
          <View style={styles.buttonGroup}>
            <SocialIconButton icon={<GoogleIcon />} text="Continue with Google" useGradient onPress={handleGoogleLogin} />
            <SocialIconButton icon={<AppleIcon />} text="Continue with Apple" onPress={handleAppleLogin} />
          </View>
          <Text style={styles.terms}>
            By tapping Continue, you agree to our{' '}
            <Text style={styles.link}>Terms</Text> and{' '}
            <Text style={styles.link}>Privacy Policy</Text>.
          </Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  content: { flex: 1, alignItems: 'center', width: '100%', justifyContent: 'center' },
  childcontent: { alignItems: 'center', marginBottom: 40 },
  title: { fontSize: 28, color: '#000', fontWeight: '700' },
  subtitle: { fontSize: 16, color: '#000', marginTop: 5 },
  prompt: { color: '#000', fontSize: 16, marginBottom: 20 },
  buttonGroup: { width: '85%', marginTop: 10 },
  terms: { color: '#000', fontSize: 12, textAlign: 'center', marginTop: 30, width: '80%' },
  link: { color: '#3A63F3', fontWeight: '500' },
});
