import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';
import { yupResolver } from '@hookform/resolvers/yup';
import { Calendar } from 'lucide-react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as yup from 'yup';

import styles from '../../../../Components/styles/profile/AboutStyles/AddExperience';
import FormInput from '../../../../Components/common/Input/FormInput';
import CheckBox from '@react-native-community/checkbox';
import { SafeAreaView } from 'react-native-safe-area-context';
import { userApi } from '../../../../services/api/userApi';

const schema = yup.object().shape({
  position: yup.string().required('Position is required'),
  organisation: yup.string().required('Organisation is required'),
  startedIn: yup.string().required('Start date is required'),
  workedTill: yup.string().when('$currentlyWorking', {
    is: false,
    then: (schema) => schema.required('End date is required'),
    otherwise: (schema) => schema.notRequired(),
  }),
  summary: yup.string().required('Summary is required').max(100, 'Max 100 characters allowed'),
});

const AddExperience = ({ navigation }: any) => {
  const [currentlyWorking, setCurrentlyWorking] = useState(false);
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    resetField,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      position: '',
      organisation: '',
      startedIn: '',
      workedTill: '',
      summary: '',
    },
    context: { currentlyWorking },
  });

  const onSubmit = async (data: any) => {
    try {
      setIsSubmitting(true);

      // Prepare payload according to API requirements
      const payload = {
        position: data.position.trim(),
        organisation: data.organisation.trim(),
        startedIn: data.startedIn,
        workedTill: currentlyWorking ? undefined : data.workedTill,
        currentlyWorking: currentlyWorking,
        summary: data.summary.trim(),
      };

      console.log('Submitting experience:', payload);

      // Call API
      const response = await userApi.addExperience(payload);

      console.log('API Response:', response);

      if (response.success) {
        Alert.alert(
          'Success', 
          'Experience added successfully!', 
          [
            {
              text: 'OK',
              onPress: () => navigation.goBack(),
            },
          ]
        );
      } else {
        Alert.alert('Error', response.message || 'Failed to add experience');
      }
    } catch (error: any) {
      console.error('Error adding experience:', error);
      console.error('Error response:', error?.response?.data);
      
      const errorMessage = error?.response?.data?.message || 
                          error?.message || 
                          'Failed to add experience. Please try again.';
      
      Alert.alert('Error', errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCurrentlyWorkingChange = (value: boolean) => {
    setCurrentlyWorking(value);
    if (value) {
      // Clear workedTill when currently working is checked
      setValue('workedTill', '');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Header */}
      <View style={{
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        paddingTop: Platform.OS === 'android' ? 8 : 0,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
      }}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()} 
          disabled={isSubmitting}
        >
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Add Experience</Text>
        <TouchableOpacity 
          onPress={handleSubmit(onSubmit)} 
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <ActivityIndicator size="small" color="#4f46e5" />
          ) : (
            <Ionicons name="checkmark" size={24} color="green" />
          )}
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView 
          contentContainerStyle={styles.container} 
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >

          {/* Position */}
          <Controller
            control={control}
            name="position"
            render={({ field }) => (
              <FormInput
                label="Position"
                value={field.value}
                onChangeText={field.onChange}
                error={errors.position?.message}
                onClear={() => resetField('position')}
                placeholder="UI/UX Designer"
                editable={!isSubmitting}
              />
            )}
          />

          {/* Organisation */}
          <Controller
            control={control}
            name="organisation"
            render={({ field }) => (
              <FormInput
                label="Organisation"
                value={field.value}
                onChangeText={field.onChange}
                error={errors.organisation?.message}
                onClear={() => resetField('organisation')}
                placeholder="Byecom Innovation"
                editable={!isSubmitting}
              />
            )}
          />

          {/* Started In */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Started In</Text>
            <Controller
              control={control}
              name="startedIn"
              render={({ field }) => (
                <>
                  <TouchableOpacity
                    style={styles.dateInput}
                    onPress={() => setShowStartDatePicker(true)}
                    disabled={isSubmitting}
                  >
                    <Text style={{ color: field.value ? '#000' : '#999' }}>
                      {field.value || 'Select start date'}
                    </Text>
                    <Calendar size={18} color="#888" />
                  </TouchableOpacity>

                  {showStartDatePicker && (
                    <DateTimePicker
                      value={field.value ? new Date(field.value) : new Date()}
                      mode="date"
                      display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                      maximumDate={new Date()}
                      onChange={(event, selectedDate) => {
                        setShowStartDatePicker(false);
                        if (selectedDate) {
                          const formatted = selectedDate.toISOString().split('T')[0];
                          field.onChange(formatted);
                        }
                      }}
                    />
                  )}

                  {errors.startedIn && (
                    <Text style={styles.error}>{errors.startedIn.message}</Text>
                  )}
                </>
              )}
            />
          </View>

          {/* Checkbox */}
          <View style={[styles.checkboxContainer, styles.fieldContainer]}>
            <CheckBox
              value={currentlyWorking}
              onValueChange={handleCurrentlyWorkingChange}
              style={{ marginRight: 8, width: 22, height: 22 }}
              tintColors={{ true: '#4f46e5', false: '#888' }}
              disabled={isSubmitting}
            />
            <Text style={styles.checkboxLabel}>Currently working here</Text>
          </View>

          {/* Worked Till - Only show if not currently working */}
          {!currentlyWorking && (
            <View style={styles.fieldContainer}>
              <Text style={styles.label}>Worked Till</Text>
              <Controller
                control={control}
                name="workedTill"
                render={({ field }) => (
                  <>
                    <TouchableOpacity
                      style={styles.dateInput}
                      onPress={() => setShowEndDatePicker(true)}
                      disabled={isSubmitting}
                    >
                      <Text style={{ color: field.value ? '#000' : '#999' }}>
                        {field.value || 'Select end date'}
                      </Text>
                      <Calendar size={18} color="#888" />
                    </TouchableOpacity>

                    {showEndDatePicker && (
                      <DateTimePicker
                        value={field.value ? new Date(field.value) : new Date()}
                        mode="date"
                        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                        maximumDate={new Date()}
                        onChange={(event, selectedDate) => {
                          setShowEndDatePicker(false);
                          if (selectedDate) {
                            const formatted = selectedDate.toISOString().split('T')[0];
                            field.onChange(formatted);
                          }
                        }}
                      />
                    )}

                    {errors.workedTill && (
                      <Text style={styles.error}>{errors.workedTill.message}</Text>
                    )}
                  </>
                )}
              />
            </View>
          )}

          {/* Summary */}
          <View style={styles.fieldContainer}>
            <Controller
              control={control}
              name="summary"
              render={({ field }) => (
                <View>
                  <Text style={styles.label}>Summary (100 characters max)</Text>
                  <TextInput
                    style={styles.textArea}
                    multiline
                    maxLength={100}
                    value={field.value}
                    onChangeText={field.onChange}
                    placeholder="Brief description of your role and achievements..."
                    editable={!isSubmitting}
                  />
                  <Text style={styles.charCount}>{field.value.length}/100</Text>
                  {errors.summary && (
                    <Text style={styles.error}>{errors.summary.message}</Text>
                  )}
                </View>
              )}
            />
          </View>

          {/* Save Button */}
          <TouchableOpacity 
            style={[styles.saveButton, isSubmitting && { opacity: 0.6 }]} 
            onPress={handleSubmit(onSubmit)}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <ActivityIndicator size="small" color="#fff" />
                <Text style={styles.saveText}>Saving...</Text>
              </View>
            ) : (
              <Text style={styles.saveText}>Save</Text>
            )}
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AddExperience;