import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './styles/profile/profile';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../types/navigation';

// Type navigation prop for Header
type HeaderNavigationProp = NativeStackNavigationProp<ProfileStackParamList>;

const Header: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<HeaderNavigationProp>();

  return (
    <View style={[styles.headerWrapper, { paddingTop: insets.top }]}>
      {/* ===== Top Bar (Absolute) ===== */}
      <View style={styles.topBar}>
        {/* Left: Username */}
        <Text style={styles.topBarUsername} numberOfLines={1}>
          @Sarthak Ranjan
        </Text>

        {/* Right: Icons */}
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

      {/* Profile Info Section */}
      <View style={styles.profileRowWrapper}>
        <View style={styles.profileRow}>
          <Image
            source={require('../assets/Images/defaultprofile.png')}
            style={styles.avatar}
          />
          <View style={{ marginLeft: 10 }}>
            <Text style={styles.name}>Sarthak Ranjan Hota</Text>
            <Text style={styles.subtitle}>
              UI/UX Designer | CEO Of Design Spark Studio
            </Text>
          </View>
        </View>

        {/* Edit icon */}
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() => navigation.navigate('EditProfile')}
        >
          <Ionicons name="create-outline" size={20} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Location & Joined */}
      <View style={styles.placeContainer}>
        <View style={styles.placeItem}>
          <Ionicons name="location-outline" size={18} color="#777" />
          <Text style={styles.placeText}>Karangamal, Nuapada</Text>
        </View>
        <View style={styles.placeItem}>
          <Ionicons name="calendar-outline" size={18} color="#777" />
          <Text style={styles.placeText}>Joined Jun 2023</Text>
        </View>
      </View>
    </View>
  );
};

export default Header;
