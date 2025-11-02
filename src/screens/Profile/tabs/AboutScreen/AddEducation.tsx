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
import CheckBox from '@react-native-community/checkbox';
import { yupResolver } from '@hookform/resolvers/yup';
import { Calendar } from 'lucide-react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as yup from 'yup';

import FormInput from '../../../../Components/common/Input/FormInput';
import styles from '../../../../Components/styles/profile/AboutStyles/AddEducationStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { userApi } from '../../../../services/api/userApi';

const schema = yup.object().shape({
  degree: yup.string().required('Degree is required'),
  stream: yup.string().required('Stream is required'),
  schoolOrCollege: yup.string().required('School/College is required'),
  startedIn: yup.string().required('Start date is required'),
  studiedTill: yup.string().when('currentlyStudying', {
    is: false,
    then: (schema) => schema.required('End date is required'),
    otherwise: (schema) => schema.notRequired(),
  }),
  summary: yup.string().required('Summary is required').max(100, 'Max 100 characters allowed'),
});

const AddEducation = ({ navigation }: any) => {
  const [currentlyStudying, setCurrentlyStudying] = useState(false);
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
      degree: '',
      stream: '',
      schoolOrCollege: '',
      startedIn: '',
      studiedTill: '',
      summary: '',
    },
    context: { currentlyStudying },
  });

  const onSubmit = async (data: any) => {
    try {
      setIsSubmitting(true);

      const payload = {
        degree: data.degree,
        stream: data.stream,
        schoolOrCollege: data.schoolOrCollege,
        startedIn: data.startedIn,
        studiedTill: currentlyStudying ? undefined : data.studiedTill,
        currentlyStudying: currentlyStudying,
        summary: data.summary,
      };

      const response = await userApi.addEducation(payload);

      if (response.success) {
        Alert.alert('Success', 'Education added successfully', [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]);
      }
    } catch (error: any) {
      console.error('Error adding education:', error);
      Alert.alert(
        'Error',
        error?.response?.data?.message || 'Failed to add education. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCurrentlyStudyingChange = (value: boolean) => {
    setCurrentlyStudying(value);
    if (value) {
      setValue('studiedTill', '');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Header */}
      <View
        style={{
          height: 56,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 12,
          paddingTop: Platform.OS === 'android' ? 8 : 0,
          borderBottomWidth: 1,
          borderBottomColor: '#ddd',
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} disabled={isSubmitting}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Add Education</Text>
        <TouchableOpacity onPress={handleSubmit(onSubmit)} disabled={isSubmitting}>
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
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
          {/* Degree */}
          <Controller
            control={control}
            name="degree"
            render={({ field }) => (
              <FormInput
                label="Degree"
                value={field.value}
                onChangeText={field.onChange}
                error={errors.degree?.message}
                onClear={() => resetField('degree')}
                placeholder="Bachelor of Technology"
              />
            )}
          />

          {/* Stream */}
          <Controller
            control={control}
            name="stream"
            render={({ field }) => (
              <FormInput
                label="Stream"
                value={field.value}
                onChangeText={field.onChange}
                error={errors.stream?.message}
                onClear={() => resetField('stream')}
                placeholder="Computer Science"
              />
            )}
          />

          {/* School/College */}
          <Controller
            control={control}
            name="schoolOrCollege"
            render={({ field }) => (
              <FormInput
                label="School/University/College"
                value={field.value}
                onChangeText={field.onChange}
                error={errors.schoolOrCollege?.message}
                onClear={() => resetField('schoolOrCollege')}
                placeholder="GIRT University, Gunpur"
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

                  {errors.startedIn && <Text style={styles.error}>{errors.startedIn.message}</Text>}
                </>
              )}
            />
          </View>

          {/* Checkbox */}
          <View style={[styles.checkboxContainer, styles.fieldContainer]}>
            <CheckBox
              value={currentlyStudying}
              onValueChange={handleCurrentlyStudyingChange}
              style={{ marginRight: 8, width: 22, height: 22 }}
              tintColors={{ true: '#4f46e5', false: '#888' }}
            />
            <Text style={styles.checkboxLabel}>Currently Studying here</Text>
          </View>

          {/* Studied Till */}
          {!currentlyStudying && (
            <View style={styles.fieldContainer}>
              <Text style={styles.label}>Studied Till</Text>
              <Controller
                control={control}
                name="studiedTill"
                render={({ field }) => (
                  <>
                    <TouchableOpacity
                      style={styles.dateInput}
                      onPress={() => setShowEndDatePicker(true)}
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

                    {errors.studiedTill && (
                      <Text style={styles.error}>{errors.studiedTill.message}</Text>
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
                    placeholder="Brief description of your education..."
                  />
                  <Text style={styles.charCount}>{field.value.length}/100</Text>
                  {errors.summary && <Text style={styles.error}>{errors.summary.message}</Text>}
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
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.saveText}>Save</Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AddEducation;