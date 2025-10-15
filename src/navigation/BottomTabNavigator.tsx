import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { Platform, Pressable, View, useColorScheme, useColorScheme as useRNColorScheme } from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

import { Colors } from '../constants/Colors';
import TabBarBackground from '../Components/TabBarBackground';
import { HapticTab } from '../Components/HapticTab';
import Home from '../screens/Home/Home';
import SearchExploreScreen from '../screens/explore/SearchExploreScreen';
import AddPostScreen from '../screens/Addpost/AddPostScreen';
import NotificationFeed from '../screens/Notification/NotificationFeed';
import ProfileNavigator from './ProfileNavigator';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  const scheme = useColorScheme(); // 'light' | 'dark' | 'no-preference' | null
  const colorScheme: 'light' | 'dark' = scheme === 'dark' ? 'dark' : 'light'; // fallback to light
  const activeColor = Colors[colorScheme].tint;

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: activeColor,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: () => <TabBarBackground />,
        tabBarStyle: {
          height: 80,
          paddingBottom: 10,
          borderTopWidth: 0,
          ...Platform.select({
            ios: { position: 'absolute' },
            android: {},
          }),
        },
      }}
    >

 <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ color }) => <Icon name="home" size={26} color={color} />,
        }}
      />
      <Tab.Screen
        name="Search"
        component={SearchExploreScreen}
        options={{
          tabBarIcon: ({ color }) => <Icon name="search" size={26} color={color} />,
        }}
      />
      <Tab.Screen
        name="AddPost"
        component={AddPostScreen}
        options={{
          title: '',
          tabBarIcon: () => (
            <Pressable
              style={{
                width: 64,
                height: 64,
                backgroundColor: '#000',
                borderRadius: 32,
                alignItems: 'center',
                justifyContent: 'center',
                transform: [{ translateY: -20 }],
                elevation: 6,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
              }}
            >
              <Icon name="add-circle" size={40} color="white" />
            </Pressable>
          ),
          tabBarLabelStyle: { display: 'none' },
        }}
      />
      <Tab.Screen
        name="LikesFeed"
        component={NotificationFeed}
        options={{
          tabBarIcon: ({ color }) => <Icon name="heart" size={26} color={color} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileNavigator}
        options={{
          tabBarIcon: ({ color }) => <Icon name="person" size={26} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
