import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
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

const schema = yup.object().shape({
  degree: yup.string().required('Degree is required'),
  stream: yup.string().required('Stream is required'),
  shoolsorcollege: yup.string().required('School/College is required'),
  startedIn: yup.string().required('Start date is required'),
  studiedTill: yup.string().required('End date is required'),
  summary: yup.string().required('Summary is required').max(100, 'Max 100 characters allowed'),
});

const EditEducation = ({ navigation }: any) => {
  const [currentlyWorking, setCurrentlyWorking] = useState(false);
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);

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
      shoolsorcollege: '',
      startedIn: '',
      studiedTill: '',
      summary: '',
    },
  });

  const onSubmit = (data: any) => {
    console.log({ ...data, currentlyWorking });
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
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Edit Education</Text>
        <TouchableOpacity onPress={handleSubmit(onSubmit)}>
          <Ionicons name="checkmark" size={24} color="green" />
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
                placeholder="UI/UX Designer"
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
                placeholder="Byecom Innovation"
              />
            )}
          />

          {/* School/College */}
          <Controller
            control={control}
            name="shoolsorcollege"
            render={({ field }) => (
              <FormInput
                label="School/University/College"
                value={field.value}
                onChangeText={field.onChange}
                error={errors.shoolsorcollege?.message}
                onClear={() => resetField('shoolsorcollege')}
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
              value={currentlyWorking}
              onValueChange={setCurrentlyWorking}
              style={{ marginRight: 8, width: 22, height: 22 }}
              tintColors={{ true: '#4f46e5', false: '#888' }}
            />
            <Text style={styles.checkboxLabel}>Currently Studying here</Text>
          </View>

          {/* Studied Till */}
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

                  {errors.studiedTill && <Text style={styles.error}>{errors.studiedTill.message}</Text>}
                </>
              )}
            />
          </View>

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
                    placeholder="i am sarthak ranjan hota with 3+ year of experience in design field."
                  />
                  <Text style={styles.charCount}>{field.value.length}/100</Text>
                  {errors.summary && <Text style={styles.error}>{errors.summary.message}</Text>}
                </View>
              )}
            />
          </View>

          {/* Save Button */}
          <TouchableOpacity style={styles.saveButton} onPress={handleSubmit(onSubmit)}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default EditEducation;
