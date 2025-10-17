import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Platform,
  StatusBar,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  PermissionsAndroid,
  Alert,
  Modal,
  findNodeHandle,
  UIManager,
  TextInput,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { yupResolver } from '@hookform/resolvers/yup';
import { Calendar } from 'lucide-react-native';
import { Controller, useForm } from 'react-hook-form';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import * as yup from 'yup';
import FormInput from '../../Components/common/Input/FormInput';
import { styles } from '../../Components/styles/profile/EditProfilStyles';
import { SafeAreaView } from 'react-native-safe-area-context';

const genderOptions = ['Male', 'Female', 'Other'];

const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  tagline: yup.string().required('Tagline is required'),
  summary: yup.string().max(200, 'Max 200 characters'),
  location: yup.string().required('Location is required'),
  gender: yup.string().required('Gender is required'),
  dateOfBirth: yup.string().required('Date of Birth is required'),
  instagram: yup.string().url('Invalid Instagram URL').nullable(),
  facebook: yup.string().url('Invalid Facebook URL').nullable(),
  linkedin: yup.string().url('Invalid LinkedIn URL').nullable(),
  twitter: yup.string().url('Invalid Twitter URL').nullable(),
});

const socialIcons: Record<string, string> = {
  instagram: 'instagram',
  facebook: 'facebook-square',
  linkedin: 'linkedin-square',
  twitter: 'twitter',
};

const EditProfileScreen = () => {
  const navigation = useNavigation();
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [genderModalVisible, setGenderModalVisible] = useState(false);
  const [genderModalPos, setGenderModalPos] = useState({
    top: 0,
    left: 16,
    width: undefined as number | undefined,
  });
  const [tagsInput, setTagsInput] = useState('');
const [tags, setTags] = useState<string[]>([]);


const genderInputRef = useRef<React.ElementRef<typeof TouchableOpacity>>(null);

  const [showImagePickerModal, setShowImagePickerModal] = useState(false);
  const [image, setImage] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    setValue,
    resetField,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: '',
      tagline: '',
      summary: '',
      location: '',
      gender: '',
      dateOfBirth: '',
      instagram: '',
      facebook: '',
      linkedin: '',
      twitter: '',
    },
  });

  const gender = watch('gender');
  const dob = watch('dateOfBirth');

  const requestCameraPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch {
        return false;
      }
    }
    return true;
  };

  const requestStoragePermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch {
        return false;
      }
    }
    return true;
  };

  const onPickFromGallery = async () => {
    setShowImagePickerModal(false);
    const hasPermission = await requestStoragePermission();
    if (!hasPermission) {
      Alert.alert('Permission Denied', 'Storage permission is required!');
      return;
    }

    launchImageLibrary({ mediaType: 'photo', quality: 0.8 }, (response) => {
      if (response.assets?.length) {
        setImage(response.assets[0].uri || null);
      }
    });
  };

  const onPickFromCamera = async () => {
    setShowImagePickerModal(false);
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) {
      Alert.alert('Permission Denied', 'Camera permission is required!');
      return;
    }

    launchCamera({ mediaType: 'photo', quality: 0.8 }, (response) => {
      if (response.assets?.length) {
        setImage(response.assets[0].uri || null);
      }
    });
  };

  const onDateChange = (event: any, date?: Date) => {
    if (Platform.OS === 'android') setShowDatePicker(false);
    if (event.type === 'set' && date) {
      setSelectedDate(date);
      setValue('dateOfBirth', date.toISOString().split('T')[0]);
    }
  };

  const onSubmit = (data: any) => {
    console.log('Final Form Data:', data);
  };

  // measure the position of the gender input and open anchored modal/dropdown
  const openGenderModal = () => {
    const node = findNodeHandle(genderInputRef.current);
    if (!node) {
      setGenderModalVisible(true);
      return;
    }

    // Prefer measureInWindow on the component ref if available
    if (genderInputRef.current && (genderInputRef.current as any).measureInWindow) {
      (genderInputRef.current as any).measureInWindow(
        (x: number, y: number, width: number, height: number) => {
          // set top slightly below field and a left margin same as container (16)
          setGenderModalPos({ top: y + height + 6, left: Math.max(8, x), width });
          setGenderModalVisible(true);
        }
      );
    } else if (UIManager.measureInWindow) {
      UIManager.measureInWindow(node, (x: number, y: number, width: number, height: number) => {
        setGenderModalPos({ top: y + height + 6, left: Math.max(8, x), width });
        setGenderModalVisible(true);
      });
    } else {
      // fallback - just open modal centered under default left
      setGenderModalPos((p) => ({ ...p, top: 200 }));
      setGenderModalVisible(true);
    }
  };

  return (
   <SafeAreaView style={{ flex:1, backgroundColor: '#fff' }}>
  <View
    style={{
      height: 56,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 12,
      paddingTop: Platform.OS === 'android' ? 8 : 0, // small padding instead of full status bar height
      borderBottomWidth: 1,
      borderBottomColor: '#ddd',
    }}
  >
    <TouchableOpacity onPress={() => navigation.goBack()}>
      <Ionicons name="arrow-back" size={24} color="#000" />
    </TouchableOpacity>
    <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Edit Profile</Text>
    <TouchableOpacity onPress={handleSubmit(onSubmit)}>
      <Ionicons name="checkmark" size={24} color="green" />
    </TouchableOpacity>
  </View>

      {/* Content */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
      contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 25 }} 
          showsVerticalScrollIndicator={false}>
          {/* Avatar */}
          <TouchableOpacity
            onPress={() => setShowImagePickerModal(true)}
            style={styles.avatarWrapper}>
            {image ? (
              <Image source={{ uri: image }} style={styles.avatar} />
            ) : (
              <View style={styles.placeholderAvatar}>
                <Text style={styles.avatarText}>Add Photo</Text>
              </View>
            )}
          </TouchableOpacity>

          <View style={styles.BasicInfo}>
            <Text style={styles.basictext}>Basic Info</Text>

            {/* Name */}
            <Controller
              control={control}
              name="name"
              render={({ field }) => (
                <FormInput
                  label="Name"
                  value={field.value}
                  onChangeText={field.onChange}
                  error={errors.name?.message}
                  onClear={() => resetField('name')}
                  placeholder="Enter your name"
                />
              )}
            />

            {/* Tagline */}
            <Controller
              control={control}
              name="tagline"
              render={({ field }) => (
                <FormInput
                  label="Tagline"
                  value={field.value}
                  onChangeText={field.onChange}
                  error={errors.tagline?.message}
                  onClear={() => resetField('tagline')}
                  placeholder="Enter your tagline"
                />
              )}
            />

            {/* Summary */}
            <Controller
              control={control}
              name="summary"
              render={({ field }) => (
                <FormInput
                  label="Profile Summary"
                  value={field.value}
                  onChangeText={field.onChange}
                  error={errors.summary?.message}
                  onClear={() => resetField('summary')}
                  multiline
                  numberOfLines={4}
                  placeholder="Tell something about yourself"
                />
              )}
            />

            {/* Location */}
            <Controller
              control={control}
              name="location"
              render={({ field }) => (
                <FormInput
                  label="Location"
                  value={field.value}
                  onChangeText={field.onChange}
                  error={errors.location?.message}
                  onClear={() => resetField('location')}
                  placeholder="City, Country"
                />
              )}
            />

            {/* Gender */}
            <Text style={styles.label}>Gender</Text>
            <TouchableOpacity
              ref={genderInputRef}
              style={styles.dropdownInput}
              onPress={openGenderModal}
              activeOpacity={0.8}>
              <Text style={{ color: gender ? '#000' : '#999' }}>
                {gender || 'Select Gender'}
              </Text>
            </TouchableOpacity>
            {errors.gender && (
              <Text style={styles.error}>{errors.gender.message}</Text>
            )}

            {/* DOB */}
     {/* DOB */}
<Text style={styles.label}>Date Of Birth</Text>
<TouchableOpacity
  style={styles.dateInput}
  onPress={() => setShowDatePicker(true)}
  activeOpacity={0.8}
>
  <Text
    style={{
      color: dob ? '#000' : '#737373',
      fontFamily: 'Graphik Trial',
      fontSize: 16,
      fontWeight: '400',
      lineHeight: 20,
    }}
  >
    {dob || 'Select your D.O.B'}
  </Text>
  <Calendar size={18} color={dob ? '#000' : '#888'} />
</TouchableOpacity>
{errors.dateOfBirth && (
  <Text style={styles.error}>{errors.dateOfBirth.message}</Text>
)}

{showDatePicker && (
  <DateTimePicker
    value={selectedDate}
    mode="date"
    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
    maximumDate={new Date()}
    onChange={onDateChange}
  />
)}

          </View>

          {/* Social Links */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Social Links</Text>

            {(['linkedin', 'facebook', 'twitter', 'instagram'] as const).map(
              (name) => (
                <Controller
                  key={name}
                  control={control}
                  name={name}
                  render={({ field }) => (
                    <FormInput
                      label={
                        <View style={styles.labelWithIcon}>
                          <Icon
                            name={socialIcons[name]}
                            size={16}
                            color="#444"
                            style={styles.labelIcon}
                          />
                          <Text style={styles.labelText}>
                            {name.charAt(0).toUpperCase() + name.slice(1)}
                          </Text>
                        </View>
                      }
                      value={field.value ?? ''}
                      onChangeText={field.onChange}
                      error={errors[name]?.message}
                      onClear={() => resetField(name)}
                      placeholder={`Enter ${name} link`}
                    />
                  )}
                />
              )
            )}
          </View>

   {/* Design Niche Tags */}
     <Text style={[styles.label, { marginTop: 2 }]}>Design Niche</Text>

<View style={tagStyles.inputWrapper}>

  {tags.map((tag, index) => (
    <View key={index} style={tagStyles.tag}>
      <Text style={tagStyles.tagText}>{tag}</Text>
      <TouchableOpacity
        onPress={() => setTags(tags.filter((_, i) => i !== index))}
        style={tagStyles.removeTagButton}
      >
        <Text style={tagStyles.removeTagText}>×</Text>
      </TouchableOpacity>
    </View>
  ))}

  <TextInput
    style={tagStyles.input}
    value={tagsInput}
    placeholder={tags.length === 0 ? 'Add tags (separated by comma)' : ''}
    onChangeText={setTagsInput}
    onSubmitEditing={() => {
      const newTags = tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0);
      setTags([...tags, ...newTags]);
      setTagsInput('');
    }}
    returnKeyType="done"
  />
</View>





          {/* Save */}
          <TouchableOpacity
            onPress={handleSubmit(onSubmit)}
            style={styles.saveButton}>
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Image Picker Modal */}
      <Modal
        visible={showImagePickerModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowImagePickerModal(false)}>
        <TouchableOpacity
          style={modalStyles.overlay}
          activeOpacity={1}
          onPress={() => setShowImagePickerModal(false)}>
          <View style={modalStyles.modalContent}>
            <Text style={modalStyles.modalTitle}>Choose Photo</Text>

            <TouchableOpacity
              style={modalStyles.optionButton}
              onPress={onPickFromCamera}>
              <Ionicons name="camera-outline" size={24} color="#007AFF" />
              <Text style={modalStyles.optionText}>Take Photo</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={modalStyles.optionButton}
              onPress={onPickFromGallery}>
              <Ionicons name="images-outline" size={24} color="#007AFF" />
              <Text style={modalStyles.optionText}>Choose from Gallery</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[modalStyles.optionButton, modalStyles.cancelButton]}
              onPress={() => setShowImagePickerModal(false)}>
              <Text style={modalStyles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

<Modal
  visible={genderModalVisible}
  transparent
  animationType="fade"
  onRequestClose={() => setGenderModalVisible(false)}
>
  <TouchableOpacity
    style={anchorStyles.overlay}
    activeOpacity={1}
    onPress={() => setGenderModalVisible(false)}
  >
    <View
      style={[
        anchorStyles.dropdown,
        {
          top: genderModalPos.top,
          left: genderModalPos.left,
          width: genderModalPos.width ?? undefined,
        },
      ]}
    >
      {/* Header */}
      <View style={anchorStyles.header}>
        <Text style={anchorStyles.headerText}>Select Gender</Text>
        <View style={anchorStyles.chevron}>
          <Ionicons name="chevron-up" size={18} color="#9b9b9b" />
        </View>
      </View>

      {/* Options */}
      <View style={anchorStyles.options}>
        {genderOptions.map((option) => (
          <TouchableOpacity
            key={option}
            onPress={() => {
              setValue('gender', option);
              setGenderModalVisible(false);
            }}
            style={[
              anchorStyles.optionRow,
              option === gender && anchorStyles.optionRowSelected,
            ]}
            activeOpacity={0.8}
          >
            <Text
              style={[
                anchorStyles.optionText,
                option === gender
                  ? { color: '#007AFF', fontWeight: '700' }
                  : { color: '#737373' },
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  </TouchableOpacity>
</Modal>


    </SafeAreaView>
  );
};

export default EditProfileScreen;

const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16, // slightly more rounded
    paddingVertical: 24,
    paddingHorizontal: 20,
    width: '85%',
    alignItems: 'stretch',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 24,
    color: '#333',
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    marginBottom: 16, // more spacing between options
    paddingHorizontal: 20,
  },
  optionText: {
    fontSize: 16,
    color: '#007AFF',
    marginLeft: 16, // slightly more space from the icon
  },
  cancelButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    paddingVertical: 14,
  },
  cancelText: {
    textAlign: 'center',
    color: '#333',
    fontSize: 16,
    fontWeight: '500',
  },
});


const anchorStyles = StyleSheet.create({
  overlay: {
    flex: 1,
  },
  dropdown: {
    position: 'absolute',
    backgroundColor: '#F5F5F5',       // same as input bg
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#6F8DE7',          // same as input border
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  header: {
    backgroundColor: '#F5F5F5',      // match input
    paddingVertical: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#6F8DE7',    // match input border for header line
  },
  headerText: {
    color: '#333',
    fontFamily: 'Graphik Trial',
    fontSize: 16,
    fontWeight: '400',
  },
  chevron: {
    backgroundColor: '#F5F5F5',      // match input bg
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  options: {
    // vertical flow
  },
  optionRow: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: '#F5F5F5',      // match input bg
    borderBottomWidth: 1,
    borderBottomColor: '#6F8DE7',    // optional: match border for rows
  },
  optionRowSelected: {
    backgroundColor: '#F5F5F5',
  },
  optionText: {
    fontSize: 16,
    textAlign: 'left',
    fontFamily: 'Graphik Trial',
    fontWeight: '400',
    color: '#737373',                 // placeholder color for unselected
  },
});



const tagStyles = StyleSheet.create({
  inputWrapper: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    gap: 10, // space between tags
    paddingVertical: 16,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#6F8DE7',
    minHeight: 90,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 5,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#E0E0E0',
    marginRight: 5,
    marginBottom: 5,
  },
  tagText: {
    fontSize: 14,
    color: '#333',
  },
  removeTagButton: {
    marginLeft: 6,
  },
  removeTagText: {
    fontSize: 16,
    color: '#777',
  },
  input: {
    flexGrow: 1, // make input take remaining space
    fontSize: 16,
    color: '#000',
    minWidth: 100, // avoid collapsing too small
    paddingVertical: 4,
  },
});
