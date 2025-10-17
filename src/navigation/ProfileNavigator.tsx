// navigators/ProfileNavigator.tsx
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons'; // <-- changed import
import { ProfileStackParamList } from '../types/navigation';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import EditProfileScreen from '../screens/Profile/EditProfileScreen';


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



      {/* <Stack.Screen
        name="AddExperince"
        component={AddExperience}
        options={({ navigation }) => ({
          headerTitle: 'Add Experience',
          ...commonOptions(navigation),
        })}
      /> */}

      {/* <Stack.Screen
        name="EditExperince"
        component={EditExperience}
        options={({ navigation }) => ({
          headerTitle: 'Edit Experience',
          ...commonOptions(navigation),
        })}
      /> */}

      {/* <Stack.Screen
        name="AddEducation"
        component={AddEducation}
        options={({ navigation }) => ({
          headerTitle: 'Add Education',
          ...commonOptions(navigation),
        })}
      /> */}

      {/* <Stack.Screen
        name="EditEducation"
        component={EditEducation}
        options={({ navigation }) => ({
          headerTitle: 'Edit Education',
          ...commonOptions(navigation),
        })}
      /> */}

      {/* <Stack.Screen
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
      /> */}

      {/* <Stack.Screen
        name="AddProjects"
        component={AddProjects}
        options={({ navigation }) => ({
          headerTitle: 'Add Projects',
          ...commonOptions(navigation),
        })}
      /> */}

      {/* <Stack.Screen
        name="EditProjects"
        component={EditProjects}
        options={({ navigation }) => ({
          headerTitle: 'Edit Projects',
          ...commonOptions(navigation),
        })}
      />  */}
    </Stack.Navigator>
  );
};

export default ProfileNavigator;
