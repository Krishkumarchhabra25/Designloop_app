import React, { useLayoutEffect } from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ProfileStackParamList } from '../types/navigation';
import FollowersTab from '../screens/Profile/tabs/FollowersTab';
import FollowingTab from '../screens/Profile/tabs/FollowingTab';
import { StackNavigationProp } from '@react-navigation/stack';


type NavigationProp = StackNavigationProp<ProfileStackParamList, 'FollowersFollowing'>;

const Tab = createMaterialTopTabNavigator();

const FollowersFollowingTabs = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<any>();
  const initialRouteName = route?.params?.initialTab || 'Followers';

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: '@sarthakranjan',
      headerTitleAlign: 'center',
      headerTitleStyle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#000',
      },
    });
  }, [navigation]);

  return (
    <Tab.Navigator
  initialRouteName={initialRouteName}
  screenOptions={{
    tabBarLabelStyle: { fontSize: 14, fontWeight: '600', textTransform: 'none' },
    tabBarIndicatorStyle: { backgroundColor: '#007AFF', height: 3 },
    tabBarActiveTintColor: '#000',
    tabBarInactiveTintColor: '#888',
    tabBarStyle: {
      backgroundColor: '#fff',
      elevation: 0,
      shadowOpacity: 0,
      borderBottomWidth: 1, 
      borderBottomColor: '#E5E5E5'
    },
  }}
>

      <Tab.Screen name="Followers" component={FollowersTab} />
      <Tab.Screen name="Following" component={FollowingTab} />
    </Tab.Navigator>
  );
};

export default FollowersFollowingTabs;
