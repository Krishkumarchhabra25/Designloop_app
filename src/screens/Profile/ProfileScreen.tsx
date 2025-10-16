import React from 'react';
import { StatusBar, View } from 'react-native';
import Header from '../../Components/Header';
import Stats from '../../Components/Stats';
import TabRoutes from '../../Components/TabRoutes';
import { styles } from '../../Components/styles/profile/profile';

const ProfileScreen = () => {
  return (
    
    <View style={styles.wrapper}>
            <StatusBar
              barStyle="dark-content"
              translucent
              backgroundColor="transparent"
            />
      <Header />
      <Stats />
      <View style={{ flex: 1 }}>
        <TabRoutes />
      </View>
    </View>
  );
};

export default ProfileScreen;
