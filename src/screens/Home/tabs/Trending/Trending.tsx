// screens/Trending.tsx
import React, { useState, useRef } from 'react';
import { SafeAreaView, View, Text, FlatList, Image, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { posts as initialPosts } from '../../../../Components/json/PostJson';
import LikesSheet from '../../../../Components/LikesSheet';
import CommentsSheet from '../../../../Components/CommentsSheet';
import { BottomSheetMethods } from '../../../../Components/BottomSheet';

const { width } = Dimensions.get('window');

const Trending = () => {
  const [posts] = useState(initialPosts);
  const [expandedPosts, setExpandedPosts] = useState<string[]>([]);
  const [currentUpvotes, setCurrentUpvotes] = useState<any[]>([]);
  const [currentComments, setCurrentComments] = useState<any[]>([]);

  const likesSheetRef = useRef<BottomSheetMethods>(null);
  const commentsSheetRef = useRef<BottomSheetMethods>(null);

  const toggleExpand = (id: string) =>
    setExpandedPosts(prev => prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]);

  const handleAddComment = (text: string) => {
    console.log('Adding comment:', text);
    // Add your logic to save the comment
  };

  const handleAddReply = (commentId: string, text: string) => {
    console.log('Adding reply to:', commentId, text);
    // Add your logic to save the reply
  };

  const openLikesSheet = (upvotes: any[]) => {
    // Close any open sheet first
    commentsSheetRef.current?.collapse();
    // Set data and open
    setCurrentUpvotes(upvotes || []);
    setTimeout(() => {
      likesSheetRef.current?.expand();
    }, 100);
  };

  const openCommentsSheet = (comments: any[]) => {
    // Close any open sheet first
    likesSheetRef.current?.collapse();
    // Set data and open
    setCurrentComments(comments || []);
    setTimeout(() => {
      commentsSheetRef.current?.expand();
    }, 100);
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={posts.filter(p => p.tab === 0)}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const isExpanded = expandedPosts.includes(item.id);
          return (
            <View style={styles.postContainer}>
              {/* Header */}
              <View style={styles.header}>
                <Image 
                  source={{ uri: item.user.profilePhoto }} 
                  style={styles.profilePhoto} 
                />
                <View style={styles.userInfo}>
                  <Text style={styles.name}>{item.user.name}</Text>
                  <Text style={styles.username}>
                    @{item.user.username} · {item.date}
                  </Text>
                </View>
                <View style={styles.headerIcons}>
                  <TouchableOpacity 
                    onPress={() => toggleExpand(item.id)}
                    style={styles.iconButton}
                  >
                    <Icon name="ellipsis-vertical" size={22} color="#666" />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.iconButton}>
                    <Icon name="bookmark-outline" size={22} color="#666" />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Description */}
              <Text 
                numberOfLines={isExpanded ? undefined : 3} 
                style={styles.postDescription}
              >
                {item.postDescription}
              </Text>
              {!isExpanded && item.postDescription.length > 100 && (
                <TouchableOpacity onPress={() => toggleExpand(item.id)}>
                  <Text style={styles.moreText}>More</Text>
                </TouchableOpacity>
              )}

              {/* Images */}
              {item.images && item.images.length > 0 && (
                <ScrollView 
                  horizontal 
                  showsHorizontalScrollIndicator={false} 
                  style={styles.imageScroll}
                >
                  {item.images.map((img, idx) => (
                    <Image 
                      key={`${item.id}-img-${idx}`}
                      source={{ uri: img }} 
                      style={styles.postImage} 
                    />
                  ))}
                </ScrollView>
              )}

              {/* Actions */}
              <View style={styles.actionsRow}>
                <TouchableOpacity 
                  style={styles.actionButton} 
                  onPress={() => openLikesSheet(item.upvotes || [])}
                >
                  <View style={styles.circleIcon}>
                    <Icon name="arrow-up" size={18} color="#000" />
                  </View>
                  <Text style={styles.actionCount}>{item.upvotesCount || 0}</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={styles.actionButton} 
                  onPress={() => openCommentsSheet(item.comments || [])}
                >
                  <Icon name="chatbubble-outline" size={22} color="#666" />
                  <Text style={styles.actionCount}>
                    {item.commentsCount || (item.comments || []).length}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                  <Icon name="repeat-outline" size={22} color="#666" />
                  <Text style={styles.actionCount}>{item.reposts || 0}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                  <Icon name="share-outline" size={22} color="#666" />
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />

      {/* Bottom Sheets */}
      <LikesSheet ref={likesSheetRef} data={currentUpvotes} />
      <CommentsSheet 
        ref={commentsSheetRef} 
        comments={currentComments} 
        onAddComment={handleAddComment} 
        onAddReply={handleAddReply} 
      />
    </SafeAreaView>
  );
};

export default Trending;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
  listContent: {
    paddingBottom: 80,
  },
  postContainer: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  profilePhoto: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  userInfo: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontWeight: '600',
    fontSize: 16,
    color: '#000',
    marginBottom: 2,
  },
  username: {
    color: '#666',
    fontSize: 13,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    padding: 4,
    marginLeft: 8,
  },
  postDescription: {
    fontSize: 15,
    lineHeight: 22,
    color: '#000',
    marginBottom: 8,
  },
  moreText: {
    color: '#6F8DE7',
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 12,
  },
  imageScroll: {
    marginVertical: 12,
  },
  postImage: {
    width: width - 32,
    height: 240,
    borderRadius: 12,
    marginRight: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E5E5E5',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  circleIcon: {
    borderWidth: 1.5,
    borderColor: '#000',
    borderRadius: 20,
    padding: 4,
    marginRight: 6,
  },
  actionCount: {
    marginLeft: 6,
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
});