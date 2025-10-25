import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Image,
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
import DateTimePicker from '@react-native-community/datetimepicker';
import CheckBox, { CheckBoxBase } from '@react-native-community/checkbox';
import { Calendar } from 'lucide-react-native';
// import DocumentPicker from 'react-native-document-picker';
import { launchImageLibrary, Asset } from 'react-native-image-picker';
import * as yup from 'yup';
import styles from '../../../../Components/styles/profile/AboutStyles/AddProjectsStyles';
import FormInput from '../../../../Components/common/Input/FormInput';
import { SafeAreaView } from 'react-native-safe-area-context';

const schema = yup.object().shape({
  title: yup.string().required('Title is required'),
  summary: yup.string().required('Summary is required').max(100, 'Max 100 characters allowed'),
  description: yup.string().required('Description is required'),
  startedIn: yup.string().required('Start date is required'),
  completedIn: yup.string().required('Completed date is required'),
  projectUrl: yup.string().required('Project URL is required'),
});

const EditProjects = ({ navigation }: any) => {
  const [currentlyWorking, setCurrentlyWorking] = useState(false);
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    resetField,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: '',
      summary: '',
      description: '',
      startedIn: '',
      completedIn: '',
      projectUrl: '',
    },
  });

  // Image picker
const onPickImage = async () => {
  const result = await launchImageLibrary({
    mediaType: 'photo',
    quality: 0.8,
  });

  if (!result.didCancel && result.assets && result.assets.length > 0 && result.assets[0].uri) {
    setImage(result.assets[0].uri); // safe now
  }
};


  // Document picker
  // const onPickFile = async () => {
  //   try {
  //     const res = await DocumentPicker.pickSingle({
  //       type: [DocumentPicker.types.pdf, DocumentPicker.types.doc, DocumentPicker.types.docx],
  //     });
  //     setFileName(res.name);
  //   } catch (err: any) {
  //     if (DocumentPicker.isCancel(err)) {
  //       // user canceled
  //     } else {
  //       console.warn(err);
  //     }
  //   }
  // };

  const onSubmit = (data: any) => {
    console.log({ ...data, currentlyWorking, image, fileName });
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
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Edit Project</Text>
        <TouchableOpacity onPress={handleSubmit(onSubmit)}>
          <Ionicons name="checkmark" size={24} color="green" />
        </TouchableOpacity>
      </View>

      {/* Form */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
          {/* Cover Image */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Project Cover Image</Text>
            {image ? (
              <View style={styles.imageWrapper}>
                <Image source={{ uri: image }} style={styles.imagePreview} />
                <TouchableOpacity style={styles.imageCloseIcon} onPress={() => setImage(null)}>
                  <Ionicons name="close-circle" size={22} color="#ff4d4f" />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity style={styles.imageUploadBox} onPress={onPickImage}>
                <Ionicons name="image-outline" size={40} color="#4F46E5" />
                <Text style={styles.imageUploadText}>
                  Click to pick & attach Project Cover image{'\n'}
                  <Text style={{ color: '#999' }}>image should be in 16:9 ratio</Text>
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Title */}
          <Controller
            control={control}
            name="title"
            render={({ field }) => (
              <FormInput
                label="Title"
                value={field.value}
                onChangeText={field.onChange}
                error={errors.title?.message}
                onClear={() => resetField('title')}
                placeholder="Finsecure Case Study"
              />
            )}
          />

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
                    placeholder="Brief project summary."
                  />
                  <Text style={styles.charCount}>{field.value.length}/100</Text>
                  {errors.summary && <Text style={styles.error}>{errors.summary.message}</Text>}
                </View>
              )}
            />
          </View>

          {/* Started In */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Started In</Text>
            <Controller
              control={control}
              name="startedIn"
              render={({ field }) => (
                <>
                  <TouchableOpacity style={styles.dateInput} onPress={() => setShowStartDatePicker(true)}>
                    <Text style={{ color: field.value ? '#000' : '#999' }}>
                      {field.value || 'Select date'}
                    </Text>
                    <Calendar size={18} color="#888" />
                  </TouchableOpacity>
                  {showStartDatePicker && (
                    <DateTimePicker
                      value={field.value ? new Date(field.value) : new Date()}
                      mode="date"
                      display={Platform.OS === 'ios' ? 'spinner' : 'default'}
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

          {/* Currently Working */}
          <View style={[styles.checkboxContainer, styles.fieldContainer]}>
            <CheckBox
              value={currentlyWorking}
              onValueChange={setCurrentlyWorking}
              tintColors={{ true: '#4f46e5', false: '#888' }}
              style={styles.checkbox}
            />
            <Text style={styles.checkboxLabel}>Currently working here</Text>
          </View>

          {/* Completed In */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Completed In</Text>
            <Controller
              control={control}
              name="completedIn"
              render={({ field }) => (
                <>
                  <TouchableOpacity style={styles.dateInput} onPress={() => setShowEndDatePicker(true)}>
                    <Text style={{ color: field.value ? '#000' : '#999' }}>
                      {field.value || 'Select date'}
                    </Text>
                    <Calendar size={18} color="#888" />
                  </TouchableOpacity>
                  {showEndDatePicker && (
                    <DateTimePicker
                      value={field.value ? new Date(field.value) : new Date()}
                      mode="date"
                      display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                      onChange={(event, selectedDate) => {
                        setShowEndDatePicker(false);
                        if (selectedDate) {
                          const formatted = selectedDate.toISOString().split('T')[0];
                          field.onChange(formatted);
                        }
                      }}
                    />
                  )}
                  {errors.completedIn && <Text style={styles.error}>{errors.completedIn.message}</Text>}
                </>
              )}
            />
          </View>

          {/* File Attach */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>File Attach (DOC/PDF)</Text>
            {fileName ? (
              <View style={styles.fileWrapper}>
                <View style={styles.fileIconNameWrapper}>
                  <Ionicons name="document-text-outline" size={18} color="#fff" />
                  <Text style={styles.fileName}>{fileName}</Text>
                </View>
                <TouchableOpacity onPress={() => setFileName(null)}>
                  <Ionicons name="close-circle-outline" size={22} color="#fff" />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity style={styles.fileAttachButton} >
                <Ionicons name="add" size={20} color="#4F46E5" />
                <Text style={styles.fileAttachText}>Attach File</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Project URL */}
          <Controller
            control={control}
            name="projectUrl"
            render={({ field }) => (
              <FormInput
                label="Project URL"
                value={field.value}
                onChangeText={field.onChange}
                error={errors.projectUrl?.message}
                onClear={() => resetField('projectUrl')}
                placeholder="https://example.com"
              />
            )}
          />

          {/* Save */}
          <TouchableOpacity style={styles.saveButton} onPress={handleSubmit(onSubmit)}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default EditProjects;
