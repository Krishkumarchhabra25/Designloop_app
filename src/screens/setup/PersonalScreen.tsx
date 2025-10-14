import React, { useRef, useState } from 'react';
import { launchImageLibrary } from 'react-native-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import LinearGradient from 'react-native-linear-gradient';
import { StatusBar } from 'react-native';
import {
  findNodeHandle,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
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



const schema = yup.object().shape({
  name: yup.string().trim().required('Name is required'),
  tagline: yup.string().trim().required('Tagline is required'),
  gender: yup.string().required('Gender is required'),
  dateOfBirth: yup.string().required('Date of Birth is required'),
});

const genderOptions = ['Male', 'Female', 'Other'];
type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'PersonalInfo'>;

const PersonalInfoScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [genderDropdownVisible, setGenderDropdownVisible] = useState(false);
  const [genderDropdownTop, setGenderDropdownTop] = useState(0);

  const genderInputRef = useRef<View>(null);
  const { updateStep } = useAccountProgress();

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
      });

      if (result.assets && result.assets.length > 0) {
        setImageUri(result.assets[0].uri ?? null);
      }
    } catch (err) {
      console.warn('Image picker error', err);
    }
  };

  return (
   <SafeAreaView style={styles.safeArea}>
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
          onSubmit={async (values) => {
            console.log('Form Data:', { ...values, imageUri });
            await updateStep(2);
            navigation.navigate('DesignNiche' , );
          }}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors, touched, setFieldValue }) => (
            <>
              {/* Avatar */}
              <TouchableOpacity onPress={pickImage} style={styles.avatarWrapper}>
                {imageUri ? <Image source={{ uri: imageUri }} style={styles.avatar} /> : <View style={styles.placeholderAvatar}><Text style={styles.avatarText}>Add Photo</Text></View>}
                <View style={styles.editIconContainer}><EditIcon /></View>
              </TouchableOpacity>

              {/* Name, Tagline, Gender, DOB */}
              <FormInput
                label="Name"
                value={values.name}
                onChangeText={handleChange('name')}
                onBlur={handleBlur('name')}
                error={touched.name ? errors.name : undefined}
                placeholder="Enter your name"
              />

              <FormInput
                label="Tagline"
                value={values.tagline}
                onChangeText={handleChange('tagline')}
                onBlur={handleBlur('tagline')}
                error={touched.tagline ? errors.tagline : undefined}
                placeholder="Enter your tagline"
              />

              <Text style={styles.label}>Gender</Text>
              <TouchableOpacity ref={genderInputRef} style={styles.dropdownInput} onPress={openGenderDropdown}>
                <Text style={{ color: values.gender ? '#000' : '#999' }}>{values.gender || 'Select Gender'}</Text>
              </TouchableOpacity>
              {touched.gender && errors.gender && <Text style={styles.error}>{errors.gender}</Text>}

              <Text style={styles.label}>Date Of Birth</Text>
              <TouchableOpacity style={styles.dateInput} onPress={() => setShowDatePicker(true)}>
                <Text style={{ color: values.dateOfBirth ? '#000' : '#999' }}>{values.dateOfBirth || 'Select your D.O.B'}</Text>
                <Calendar size={18} color="#888" />
              </TouchableOpacity>
              {touched.dateOfBirth && errors.dateOfBirth && <Text style={styles.error}>{errors.dateOfBirth}</Text>}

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
                <TouchableOpacity style={styles.dropdownOverlayTouchable} activeOpacity={1} onPress={() => setGenderDropdownVisible(false)}>
                  <View style={[styles.dropdownFloatingAbsolute, { top: genderDropdownTop }]}>
                    {genderOptions.map((option) => (
                      <TouchableOpacity key={option} onPress={() => { setFieldValue('gender', option); setGenderDropdownVisible(false); }} style={styles.dropdownOption}>
                        <Text style={styles.dropdownOptionText}>{option}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </TouchableOpacity>
              )}

              {/* Fixed bottom button */}
              <View style={styles.fixedButtonContainer}>
                <TouchableOpacity onPress={handleSubmit} style={styles.button}>
                  <LinearGradient colors={['#698CFF', '#9B84DF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.gradientButton}>
                    <Text style={styles.buttonText}>Next</Text>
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
