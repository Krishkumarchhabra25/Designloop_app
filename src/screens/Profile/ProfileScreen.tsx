import React from 'react';
import { StatusBar, View, ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import Header from '../../Components/Header';
import Stats from '../../Components/Stats';
import TabRoutes from '../../Components/TabRoutes';
import { styles } from '../../Components/styles/profile/profile';
import { useUserProfileViewModel } from './viewModel/userProfileViewModel';

const ProfileScreen: React.FC = () => {
  const { user, isLoading, isError, error, refetch } = useUserProfileViewModel();

  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />
      <View style={{ flex: 1, backgroundColor: '#fff' }}>
        {isLoading ? (
          // simple loading UI
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" />
          </View>
        ) : isError ? (
          // error UI with retry
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
            <Text style={{ marginBottom: 12, textAlign: 'center' }}>
              Something went wrong loading the profile.
            </Text>
            <TouchableOpacity onPress={() => refetch()} style={{ padding: 10, backgroundColor: '#eee', borderRadius: 6 }}>
              <Text>Retry</Text>
            </TouchableOpacity>
            <Text style={{ marginTop: 12, color: '#999' }}>{String(error)}</Text>
          </View>
        ) : (
          <>
            {/* pass user to header & stats - components will gracefully handle null */}
            <Header user={user} />
            <Stats user={user} />
            <TabRoutes  />
          </>
        )}
      </View>
    </View>
  );
};

export default ProfileScreen;
