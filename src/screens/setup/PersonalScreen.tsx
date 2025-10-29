// src/screens/auth/PersonalScreen.tsx
import React, { useRef, useState } from 'react';
import { launchImageLibrary } from 'react-native-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import LinearGradient from 'react-native-linear-gradient';
import { StatusBar, Alert, ActivityIndicator } from 'react-native';
import {
  findNodeHandle,
  Image,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
  UIManager,
  View,
} from 'react-native';
import { Formik } from 'formik';
import * as yup from 'yup';
import { Calendar } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import useAccountProgress from '../../hooks/useAccountProgress';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from '../../Components/styles/AccountSetupStyles/PersonalInfoStyles';
import EditIcon from '../../Components/common/SvgContainer/EditIcon';
import FormInput from '../../Components/common/Input/FormInput';
import { AuthStackParamList } from '../../types/navigation';
import { usePersonalInfoViewModel } from './viewmodels/PersonalInfoViewModel';

const schema = yup.object().shape({
  name: yup.string().trim().min(2, 'Name must be at least 2 characters').max(50, 'Name must be less than 50 characters').required('Name is required'),
  tagline: yup.string().trim().min(5, 'Tagline must be at least 5 characters').max(150, 'Tagline must be less than 150 characters').required('Tagline is required'),
  gender: yup.string().oneOf(['Male', 'Female', 'Other'], 'Invalid gender').required('Gender is required'),
  dateOfBirth: yup.string().required('Date of Birth is required'),
});

const genderOptions = ['Male', 'Female', 'Other'];
type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'PersonalInfo'>;

const PersonalInfoScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<any>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [genderDropdownVisible, setGenderDropdownVisible] = useState(false);
  const [genderDropdownTop, setGenderDropdownTop] = useState(0);

  const genderInputRef = useRef<View>(null);
  const { updateStep } = useAccountProgress();

  // Use ViewModel
  const { updatePersonalInfo, isUpdating, updateError, updateSuccess } = usePersonalInfoViewModel();

  const openGenderDropdown = () => {
    const handle = findNodeHandle(genderInputRef.current);
    if (handle) {
      UIManager.measure(handle, (_x, _y, _w, h, _px, py) => {
        setGenderDropdownTop(py + h);
        setGenderDropdownVisible(true);
      });
    } else {
      setGenderDropdownVisible(true);
    }
  };

  const pickImage = async () => {
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        includeBase64: false,
        quality: 0.8,
        maxWidth: 1024,
        maxHeight: 1024,
      });

      if (result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        setImageUri(asset.uri ?? null);
        setImageFile(asset);
      }
    } catch (err) {
      console.warn('Image picker error', err);
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const handleSubmit = async (values: any) => {
    try {
      // Prepare payload
      const payload = {
        name: values.name.trim(),
        bioTagline: values.tagline.trim(),
        gender: values.gender as 'Male' | 'Female' | 'Other',
        dob: values.dateOfBirth, // Already in ISO format (YYYY-MM-DD)
        profilePhoto: imageFile,
      };

      // Call mutation
      updatePersonalInfo(payload, {
        onSuccess: async () => {
          // Update local step tracking
          await updateStep(2);
          
          // Navigate to next screen
          navigation.navigate('DesignNiche');
        },
        onError: (error: any) => {
          const errorMessage = error?.response?.data?.message || 'Failed to update personal info';
          Alert.alert('Error', errorMessage);
        },
      });
    } catch (error) {
      console.error('Form submission error:', error);
      Alert.alert('Error', 'An unexpected error occurred');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.wrapper}>
          <View style={styles.container}>
            <Text style={styles.heading}>Account Setup</Text>
            <Text style={styles.subheading}>Step 1 of 2 : Personal Info</Text>

            {/* Stepper */}
            <View style={styles.progressWrapper}>
              <View style={styles.stepRow}>
                <LinearGradient colors={['#698CFF', '#9B84DF']} style={styles.stepCircle}>
                  <Text style={styles.activeStepText}>1</Text>
                </LinearGradient>
                <View style={[styles.progressLine, styles.progressLineFilled]} />
                <View style={styles.stepCircle}>
                  <Text style={styles.stepText}>2</Text>
                </View>
              </View>
            </View>

            {/* Formik Form */}
            <Formik
              initialValues={{ name: '', tagline: '', gender: '', dateOfBirth: '' }}
              validationSchema={schema}
              onSubmit={handleSubmit}
            >
              {({ handleChange, handleBlur, handleSubmit, values, errors, touched, setFieldValue }) => (
                <>
                  {/* Avatar */}
                  <TouchableOpacity onPress={pickImage} style={styles.avatarWrapper} disabled={isUpdating}>
                    {imageUri ? (
                      <Image source={{ uri: imageUri }} style={styles.avatar} />
                    ) : (
                      <View style={styles.placeholderAvatar}>
                        <Text style={styles.avatarText}>Add Photo</Text>
                      </View>
                    )}
                    <View style={styles.editIconContainer}>
                      <EditIcon />
                    </View>
                  </TouchableOpacity>

                  {/* Name */}
                  <FormInput
                    label="Name"
                    value={values.name}
                    onChangeText={handleChange('name')}
                    onBlur={handleBlur('name')}
                    error={touched.name ? errors.name : undefined}
                    placeholder="Enter your name"
                    editable={!isUpdating}
                  />

                  {/* Tagline */}
                  <FormInput
                    label="Tagline"
                    value={values.tagline}
                    onChangeText={handleChange('tagline')}
                    onBlur={handleBlur('tagline')}
                    error={touched.tagline ? errors.tagline : undefined}
                    placeholder="Enter your tagline"
                    editable={!isUpdating}
                  />

                  {/* Gender */}
                  <Text style={styles.label}>Gender</Text>
                  <TouchableOpacity
                    ref={genderInputRef}
                    style={styles.dropdownInput}
                    onPress={openGenderDropdown}
                    disabled={isUpdating}
                  >
                    <Text style={{ color: values.gender ? '#000' : '#999' }}>
                      {values.gender || 'Select Gender'}
                    </Text>
                  </TouchableOpacity>
                  {touched.gender && errors.gender && <Text style={styles.error}>{errors.gender}</Text>}

                  {/* Date of Birth */}
                  <Text style={styles.label}>Date Of Birth</Text>
                  <TouchableOpacity
                    style={styles.dateInput}
                    onPress={() => !isUpdating && setShowDatePicker(true)}
                    disabled={isUpdating}
                  >
                    <Text style={{ color: values.dateOfBirth ? '#000' : '#999' }}>
                      {values.dateOfBirth || 'Select your D.O.B'}
                    </Text>
                    <Calendar size={18} color="#888" />
                  </TouchableOpacity>
                  {touched.dateOfBirth && errors.dateOfBirth && (
                    <Text style={styles.error}>{errors.dateOfBirth}</Text>
                  )}

                  {showDatePicker && (
                    <DateTimePicker
                      value={new Date()}
                      mode="date"
                      display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                      maximumDate={new Date()}
                      onChange={(_e, selectedDate) => {
                        setShowDatePicker(false);
                        if (selectedDate) {
                          const iso = selectedDate.toISOString().split('T')[0];
                          setFieldValue('dateOfBirth', iso);
                        }
                      }}
                    />
                  )}

                  {/* Gender dropdown */}
                  {genderDropdownVisible && (
                    <TouchableOpacity
                      style={styles.dropdownOverlayTouchable}
                      activeOpacity={1}
                      onPress={() => setGenderDropdownVisible(false)}
                    >
                      <View style={[styles.dropdownFloatingAbsolute, { top: genderDropdownTop }]}>
                        {genderOptions.map((option) => (
                          <TouchableOpacity
                            key={option}
                            onPress={() => {
                              setFieldValue('gender', option);
                              setGenderDropdownVisible(false);
                            }}
                            style={styles.dropdownOption}
                          >
                            <Text style={styles.dropdownOptionText}>{option}</Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </TouchableOpacity>
                  )}

                  {/* Fixed bottom button */}
                  <View style={styles.fixedButtonContainer}>
                    <TouchableOpacity
                      onPress={() => handleSubmit()}
                      style={styles.button}
                      disabled={isUpdating}
                    >
                      <LinearGradient
                        colors={['#698CFF', '#9B84DF']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.gradientButton}
                      >
                        {isUpdating ? (
                          <ActivityIndicator color="#fff" />
                        ) : (
                          <Text style={styles.buttonText}>Next</Text>
                        )}
                      </LinearGradient>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </Formik>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default PersonalInfoScreen;