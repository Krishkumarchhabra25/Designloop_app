import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './styles/profile/profile';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../types/navigation';
import { IUser } from '../screens/auth/model/UserModel';

// Type navigation prop for Header
type HeaderNavigationProp = NativeStackNavigationProp<ProfileStackParamList>;

type Props = {
  user?: IUser | null;
};

const Header: React.FC<Props> = ({ user }) => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<HeaderNavigationProp>();

  const displayName = user?.name ?? 'Unnamed';
  const username = user?.username ?? 'username';
  const bioTagline = user?.bioTagline ?? '';
  const profilePhoto = user?.profilePhoto ?? undefined;
  const location = user?.location ?? 'Unknown';
  const joinedDate =
    user?.createdAt instanceof Date
      ? user.createdAt.toLocaleDateString()
      : user?.createdAt
      ? new Date(user.createdAt).toLocaleDateString()
      : undefined;

  return (
    <View style={[styles.headerWrapper, { paddingTop: insets.top }]}>
      <View style={styles.topBar}>
        <Text style={styles.topBarUsername} numberOfLines={1}>
          @{username}
        </Text>

        <View style={styles.iconGroup}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="share-social-outline" size={24} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="add-circle-outline" size={24} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="ellipsis-vertical" size={24} color="#000" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.profileRowWrapper}>
        <View style={styles.profileRow}>
          {profilePhoto ? (
            <Image source={{ uri: profilePhoto }} style={styles.avatar} />
          ) : (
            <Image source={require('../assets/Images/defaultprofile.png')} style={styles.avatar} />
          )}

          <View style={{ marginLeft: 10 }}>
            <Text style={styles.name}>{displayName}</Text>
            {bioTagline ? <Text style={styles.subtitle}>{bioTagline}</Text> : null}
          </View>
        </View>

        <TouchableOpacity
          style={styles.editBtn}
          onPress={() => navigation.navigate('EditProfile')}
        >
          <Ionicons name="create-outline" size={20} color="#000" />
        </TouchableOpacity>
      </View>

      <View style={styles.placeContainer}>
        <View style={styles.placeItem}>
          <Ionicons name="location-outline" size={18} color="#777" />
          <Text style={styles.placeText}>{location}</Text>
        </View>
        <View style={styles.placeItem}>
          <Ionicons name="calendar-outline" size={18} color="#777" />
          <Text style={styles.placeText}>{joinedDate ? `Joined ${joinedDate}` : 'Joined —'}</Text>
        </View>
      </View>
    </View>
  );
};

export default Header;
