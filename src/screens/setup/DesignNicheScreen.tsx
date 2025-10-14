import React from 'react';
import { SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation, RouteProp, useRoute } from '@react-navigation/native';

import useAccountProgress from '../../hooks/useAccountProgress';
import useAccountSetup from '../../hooks/useAccountSetup';
import { AuthStackParamList } from '../../types/navigation';
import styles from '../../Components/styles/AccountSetupStyles/DesignNicheStyles';
import { interests } from '../../constants/designiche';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'AccountComplete'>;
type RouteProps = RouteProp<AuthStackParamList, 'DesignNiche'>;

const DesignNicheScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();

  const { step: storedStep, updateStep } = useAccountProgress();
  const { selectedInterest, toogleInterest } = useAccountSetup();

  // In Expo Router, step came from URL params; here we use route.params
  const currentStep = storedStep || 2;

  const onFinish = async () => {
    await updateStep(3);
    navigation.navigate('AccountComplete');
  };

  const onBack = async () => {
  if (storedStep && storedStep > 1) {
    await updateStep(storedStep - 1);
    if (storedStep - 1 === 1) navigation.navigate('PersonalInfo');
  } else {
    navigation.goBack();
  }
};


  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.wrapper}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Text style={styles.heading}>Account Setup</Text>
          <Text style={styles.subheading}>Step 2 of 2 : Design Niche</Text>

          <View style={styles.progressWrapper}>
            <View style={styles.stepRow}>
              <LinearGradient colors={['#698CFF', '#9B84DF']} style={styles.stepCircle}>
                <Text style={styles.activeStepText}>1</Text>
              </LinearGradient>
              <View style={[styles.progressLine, currentStep >= 2 && styles.progressLineFilled]} />
              <LinearGradient colors={['#698CFF', '#9B84DF']} style={styles.stepCircle}>
                <Text style={styles.activeStepText}>2</Text>
              </LinearGradient>
            </View>
          </View>

          <Text style={styles.prompt}>Select your interests so we can customize your feeds</Text>

          <View style={styles.tagsWrapper}>
            {interests.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.tag, selectedInterest.includes(item) && styles.tagSelected]}
                onPress={() => toogleInterest(item)}
              >
                <Text style={[styles.tagText, selectedInterest.includes(item) && styles.tagTextSelected]}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.backButton} onPress={onBack} >
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>

          <LinearGradient
            colors={['#698CFF', '#9B84DF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.finishButtonGradient}
          >
            <TouchableOpacity onPress={onFinish} style={styles.finishButtonInner}>
              <Text style={styles.finishText}>Finish</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default DesignNicheScreen;
