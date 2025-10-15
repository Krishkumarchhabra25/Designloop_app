// BottomTabNavigator.tsx
import React from 'react';
import { useColorScheme } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

import Home from '../screens/Home/Home';
import SearchExploreScreen from '../screens/explore/SearchExploreScreen';
import AddPostScreen from '../screens/Addpost/AddPostScreen';
import NotificationFeed from '../screens/Notification/NotificationFeed';
import ProfileNavigator from './ProfileNavigator';

import { Colors } from '../constants/Colors';
import CustomTabBar from '../Components/CustomTabBar';
import { SafeAreaView } from 'react-native-safe-area-context';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  const scheme = useColorScheme();
  const colorScheme: 'light' | 'dark' = scheme === 'dark' ? 'dark' : 'light';
  const activeColor = Colors[colorScheme].tint;

  return (
<SafeAreaView style={{flex:1 }} edges={['bottom']}>
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
      }}
      // use custom tab bar component
      tabBar={(props) => <CustomTabBar {...props} activeColor={activeColor} />}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ color }) => <Icon name="home-outline" size={22} color={color} />,
        }}
      />
      <Tab.Screen
        name="Search"
        component={SearchExploreScreen}
        options={{
          tabBarIcon: ({ color }) => <Icon name="search-outline" size={22} color={color} />,
        }}
      />
      <Tab.Screen
        name="AddPost"
        component={AddPostScreen}
        options={{
          // icon handled in custom bar
          tabBarIcon: () => null,
        }}
      />
      <Tab.Screen
        name="Notifications"
        component={NotificationFeed}
        options={{
          tabBarIcon: ({ color }) => <Icon name="notifications-outline" size={22} color={color} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileNavigator}
        options={{
          tabBarIcon: () => null, // avatar handled by custom bar
        }}
      />
    </Tab.Navigator>
    </SafeAreaView>
  );
};

export default BottomTabNavigator;
