// navigators/ProfileNavigator.tsx
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons'; // <-- changed import
import { ProfileStackParamList } from '../types/navigation';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import EditProfileScreen from '../screens/Profile/EditProfileScreen';
import FollowersFollowingTabs from '../Components/FollowersFollowingTabRoute';
import AddEducation from '../screens/Profile/tabs/AboutScreen/AddEducation';
import EditEducation from '../screens/Profile/tabs/AboutScreen/EditEducation';
import AddExperience from '../screens/Profile/tabs/AboutScreen/AddExperience';
import EditExperience from '../screens/Profile/tabs/AboutScreen/EditExperience';
import AddProjects from '../screens/Profile/tabs/AboutScreen/AddProjects';
import EditProjects from '../screens/Profile/tabs/AboutScreen/EditProject';


const Stack = createNativeStackNavigator<ProfileStackParamList>();

const ProfileNavigator = () => {
  const commonOptions = (navigation: any) => ({
    headerTitleAlign: 'center',
    headerStyle: { backgroundColor: '#fff' },
    headerTintColor: '#000',
    headerLeft: () => (
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ paddingLeft: 12 }}>
        <Ionicons name="arrow-back" size={24} color="#000" />
      </TouchableOpacity>
    ),
    headerRight: () => (
      <TouchableOpacity
        onPress={() => {
          console.log('Saved');
        }}
        style={{ paddingRight: 12 }}
      >
        <Ionicons name="checkmark" size={24} color="green" />
      </TouchableOpacity>
    ),
  });

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ProfileMain"
        component={ProfileScreen}
        options={{ headerShown: false }}
      />

<Stack.Screen
  name="EditProfile"
  component={EditProfileScreen}
  options={{
    headerShown: false,
  }}
/>



      <Stack.Screen
        name="AddExperince"
        component={AddExperience}
     options={{
    headerShown: false,
  }}
      />

      <Stack.Screen
        name="EditExperince"
        component={EditExperience}
      options={{
    headerShown: false,
  }}
      />

      <Stack.Screen
        name="AddEducation"
        component={AddEducation}
          options={{
    headerShown: false,
  }}
      />

      <Stack.Screen
        name="EditEducation"
        component={EditEducation}
       options={{
    headerShown: false,
  }}
      />

      <Stack.Screen
        name="FollowersFollowing"
        component={FollowersFollowingTabs}
        options={({ navigation, route }) => ({
          headerTitle: route.params.initialTab,
          headerShadowVisible: false,
          headerStyle: { backgroundColor: '#fff' },
          headerTintColor: '#000',
          headerLeft: () => (
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ paddingLeft: 12 }}>
              <Ionicons name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>
          ),
        })}
      />

      <Stack.Screen
        name="AddProjects"
        component={AddProjects}
          options={{
    headerShown: false,
  }}
      />

      <Stack.Screen
        name="EditProjects"
        component={EditProjects}
      options={{
    headerShown: false,
  }}
      /> 
    </Stack.Navigator>
  );
};

export default ProfileNavigator;
