// components/LikesSheet.tsx
import React, { forwardRef, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import BottomSheet, { BottomSheetMethods } from './BottomSheet';

interface User {
  id: string;
  name: string;
  profilePhoto: string;
  designation?: string;
  username?: string;
}

interface LikesSheetProps {
  data: User[];
}

const LikesSheet = forwardRef<BottomSheetMethods, LikesSheetProps>(
  ({ data }, ref) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [followedUsers, setFollowedUsers] = useState<string[]>([]);

    // Reset search when data changes
    React.useEffect(() => {
      setSearchQuery('');
    }, [data]);

    const filteredData = data.filter((user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (user.username && user.username.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const toggleFollow = (userId: string) => {
      setFollowedUsers((prev) =>
        prev.includes(userId)
          ? prev.filter((id) => id !== userId)
          : [...prev, userId]
      );
    };

    return (
      <BottomSheet
        ref={ref}
        snapPoints={['70%', '90%']}
        backgroundColor="#fff"
        showDragHandle
        enableScroll={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Likes</Text>
        </View>

        {/* Count Badge */}
        <View style={styles.countBadge}>
          <View style={styles.countCircle}>
            <Icon name="arrow-up" size={14} color="#fff" />
          </View>
          <Text style={styles.countText}>{data.length}</Text>
        </View>

        {/* Search Box */}
        <View style={styles.searchContainer}>
          <Icon name="search" size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Users List */}
        <FlatList
          data={filteredData}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          scrollEnabled={false}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => {
            const isFollowing = followedUsers.includes(item.id);
            return (
              <View style={styles.userRow}>
                <Image
                  source={{ uri: item.profilePhoto }}
                  style={styles.userPhoto}
                />
                <View style={styles.userInfo}>
                  <Text style={styles.userName}>{item.name}</Text>
                  {item.designation && (
                    <Text style={styles.userDesignation}>{item.designation}</Text>
                  )}
                  {item.username && !item.designation && (
                    <Text style={styles.userDesignation}>@{item.username}</Text>
                  )}
                </View>
                <TouchableOpacity
                  style={[
                    styles.followButton,
                    isFollowing && styles.followingButton,
                  ]}
                  onPress={() => toggleFollow(item.id)}
                >
                  <Text
                    style={[
                      styles.followButtonText,
                      isFollowing && styles.followingButtonText,
                    ]}
                  >
                    {isFollowing ? 'Following' : 'Unfollow'}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          }}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No users found</Text>
            </View>
          }
        />
      </BottomSheet>
    );
  }
);

export default LikesSheet;

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: 16,
    paddingTop: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  countBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  countCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#6F8DE7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  countText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F2F5',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#000',
  },
  listContent: {
    paddingBottom: 20,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    marginBottom: 4,
  },
  userPhoto: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  userInfo: {
    flex: 1,
    marginLeft: 12,
  },
  userName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
    marginBottom: 3,
  },
  userDesignation: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  followButton: {
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 6,
    backgroundColor: '#6F8DE7',
    minWidth: 85,
    alignItems: 'center',
  },
  followingButton: {
    backgroundColor: '#E8E8E8',
  },
  followButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#fff',
  },
  followingButtonText: {
    color: '#000',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});