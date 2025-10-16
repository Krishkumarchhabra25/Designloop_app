// src/screens/profile/components/TabRoutes.tsx
import React from 'react';
import { Platform, View } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import AboutTab from '../screens/Profile/tabs/AboutTab';
import ProjectsTab from '../screens/Profile/tabs/ProjectTab';
import PortfolioTab from '../screens/Profile/tabs/PortfolioTab';
import PostTab from '../screens/Profile/tabs/PostTab';

const Tab = createMaterialTopTabNavigator();

const TabRoutes = () => {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <Tab.Navigator
        screenOptions={{
          tabBarScrollEnabled: false,
          tabBarActiveTintColor: '#3478f6',
          tabBarInactiveTintColor: '#999',
          tabBarStyle: {
              width: 'auto', 

            backgroundColor: 'white',
            elevation: 0, // removes shadow on Android
            shadowOpacity: 0, // removes shadow on iOS
            borderBottomWidth: 1,
            borderColor: '#eee',
            height: Platform.OS === 'ios' ? 48 : 50, // consistent height
          },
          tabBarLabelStyle: {
            width:'auto',
            fontWeight: 'bold',
            textTransform: 'none',
            fontSize: 13,
            paddingBottom: Platform.OS === 'android' ? 4 : 0, // fixes alignment on Android
          },
          tabBarIndicatorStyle: {
            backgroundColor: '#3478f6',
            height: 3,
            borderRadius: 2,
          },
        }}
      >
        <Tab.Screen name="About" component={AboutTab} />
        <Tab.Screen name="Portfolio" component={PortfolioTab} />
        <Tab.Screen name="Posts" component={PostTab} />
        <Tab.Screen name="Projects" component={ProjectsTab} />
      </Tab.Navigator>
    </View>
  );
};

export default TabRoutes;
