import React from 'react';
import { View, Text, Platform, StyleSheet } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Trending from '../../screens/Home/tabs/Trending/Trending';
import ForYou from '../../screens/Home/tabs/Foryou/ForYou';
import YourPeople from '../../screens/Home/tabs/Yourpeople/YourPeople';

const Tab = createMaterialTopTabNavigator();

// Dummy feed screens

const HomeTabs = () => {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <Tab.Navigator
        screenOptions={{
          tabBarScrollEnabled: false,
          tabBarActiveTintColor: '#6F8DE7', // matches your --Primary
          tabBarInactiveTintColor: '#999',
          tabBarStyle: {
            backgroundColor: '#fff',
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 1,
            borderColor: '#eee',
            height: Platform.OS === 'ios' ? 48 : 50,
          },
          tabBarLabelStyle: {
            fontFamily: 'Graphik Trial',  // your font
            fontSize: 14,
            fontWeight: '500',
            textTransform: 'none',
            paddingHorizontal: 12, // spacing for text
          },
          tabBarIndicatorStyle: {
            backgroundColor: '#6F8DE7', // same as active color
            height: 1,
            borderRadius: 2,
          },
        }}
      >
        <Tab.Screen name="Trending" component={Trending} />
        <Tab.Screen name="For You" component={ForYou} />
        <Tab.Screen name="Your People" component={YourPeople} />
      </Tab.Navigator>
    </View>
  );
};

export default HomeTabs;

const styles = StyleSheet.create({
  tabContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
