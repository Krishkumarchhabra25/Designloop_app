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
<View style={{ flex: 1, backgroundColor: '#fff' }}>
  <Header />
  <Stats />
  <TabRoutes />
</View>
</View>

  );
};

export default ProfileScreen;
