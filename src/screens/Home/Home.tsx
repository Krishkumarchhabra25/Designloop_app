import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import HomeTabs from '../../Components/home/HomeTabs';

const Home = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="transparent"
      />

      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.logoText}>DesignLoop</Text>
        <TouchableOpacity activeOpacity={0.7}>
          <Icon name="chatbubble-ellipses-outline" size={24} color="#222" />
        </TouchableOpacity>
      </View>

      {/* Feed Tabs */}
      <View style={styles.tabWrapper}>
        <HomeTabs />
      </View>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  topBar: {
    width: '100%',
    paddingHorizontal: 30,
    paddingTop: 10,
    paddingBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  logoText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
  tabWrapper: {
    flex: 1,
  },
});
