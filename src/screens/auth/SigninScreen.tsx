import React from 'react';
import { StyleSheet, Text, View, StatusBar, Alert } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import DesignLoop from '../../Components/common/SvgContainer/DesignLoop';
import SocialIconButton from '../../Components/common/SocialButtonIcon/SocialButton';
import AppleIcon from '../../Components/common/SvgContainer/AppleIcon';
import GoogleIcon from '../../Components/common/SvgContainer/GoogleIcon';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../types/navigation';
import { useAuth } from '../../context/AuthContext';
import { signInWithGoogle } from './viewModel/SigninViewModel';
import useAccountProgress from '../../hooks/useAccountProgress';

type NavProp = NativeStackNavigationProp<AuthStackParamList, 'SignIn'>;

export default function SignInScreen() {
  const { setUser } = useAuth();
  const { updateStep } = useAccountProgress();
  const navigation = useNavigation<NavProp>();
  const [loading, setLoading] = React.useState(false);

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);

      const res = await signInWithGoogle();

      if (!res.user) {
        console.warn("❌ Google Sign-In failed:", res.error);
        Alert.alert("Login failed", res.error || "Unknown error");
        setLoading(false);
        return;
      }

      console.log("✅ Signed in user:", res.user);

      // Save step to AsyncStorage
      const step = res.user.accountSetupStep ?? 0;
      await updateStep(step);

      // Set user with backend data (includes accountSetupStep)
      setUser(res.user);

      console.log("✅ Sign-in complete, step:", step);

      // Navigate based on step
      if (step === 0) {
        console.log("🎯 Navigating to PersonalInfo");
        navigation.replace('PersonalInfo');
      } else if (step === 1) {
        console.log("🎯 Navigating to DesignNiche");
        navigation.replace('DesignNiche');
      } else if (step === 2) {
        console.log("🎯 Navigating to AccountComplete");
        navigation.replace('AccountComplete');
      }
      // If step === 3, AppNavigation will handle switching to BottomTabNavigator

      setLoading(false);

    } catch (error) {
      console.error("❌ Error during Google login:", error);
      Alert.alert("Login failed", error instanceof Error ? error.message : "Unknown error");
      setLoading(false);
    }
  };

  const handleAppleLogin = () => {
    Alert.alert('Not implemented', 'Apple login not implemented yet.');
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
            <SocialIconButton 
              icon={<GoogleIcon />} 
              text={loading ? "Signing in..." : "Continue with Google"} 
              useGradient 
              onPress={handleGoogleLogin}
              disabled={loading}
            />
            <SocialIconButton 
              icon={<AppleIcon />} 
              text="Continue with Apple" 
              onPress={handleAppleLogin}
              disabled={loading}
            />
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
  buttonGroup: { width: '85%', marginTop: 10, gap: 15 },
  terms: { color: '#000', fontSize: 12, textAlign: 'center', marginTop: 30, width: '80%' },
  link: { color: '#3A63F3', fontWeight: '500' },
});