import React from 'react';
import { Text, TouchableOpacity, View, ScrollView } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../types/navigation';
import { styles } from './styles/profile/profile';
import { IUser } from '../screens/auth/model/UserModel';

type ProfileScreenNavigationProp = NativeStackNavigationProp<
  ProfileStackParamList,
  'ProfileMain'
>;

type Props = {
  user?: IUser | null;
};

const Stats: React.FC<Props> = ({ user }) => {
  const navigation = useNavigation<ProfileScreenNavigationProp>();

  const profileViews = user?.totalProfileViews ?? 0;
  const followers = user?.followerCount ?? 0;
  const following = user?.followingCount ?? 0;
  const designNiches = user?.designNicheTags ?? [];

  return (
    <View style={styles.statsWrapper}>
      <View style={styles.topRow}>
        <View style={styles.socialIcons}>
          {/* Only icons - you can wire these to links if user.socialLinks exist */}
          <Ionicons name="logo-instagram" size={30} color="#000" style={{ marginRight: 10 }} />
          <Ionicons name="logo-twitter" size={30} color="#1DA1F2" style={{ marginRight: 10 }} />
          <Ionicons name="logo-facebook" size={30} color="#1877F2" style={{ marginRight: 10 }} />
          <Ionicons name="logo-linkedin" size={30} color="#0077B5" />
        </View>

        <View style={styles.profileViews}>
          <Ionicons name="stats-chart" size={20} color="#0F0F0F" style={{ marginRight: 5 }} />
          <Text style={styles.profileViewText}>
            <Text style={{ fontWeight: '600' }}>{profileViews}</Text>
            <Text> profile Views</Text>
          </Text>
        </View>
      </View>

      <View style={styles.bottomRow}>
        <TouchableOpacity
          style={styles.statBox}
          onPress={() => navigation.navigate('FollowersFollowing', { initialTab: 'Followers' })}
        >
          <Text style={styles.statText}>{followers} Followers</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.statBox}
          onPress={() => navigation.navigate('FollowersFollowing', { initialTab: 'Following' })}
        >
          <Text style={styles.statText}>{following} Following</Text>
        </TouchableOpacity>
      </View>


    </View>
  );
};

export default Stats;
