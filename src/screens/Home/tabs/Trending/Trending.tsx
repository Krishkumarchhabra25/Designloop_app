import React, { useState, useRef } from 'react';
import { SafeAreaView, View, Text, FlatList, Image, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { posts as initialPosts } from '../../../../Components/json/PostJson';
import LikesSheet from '../../../../Components/LikesSheet';
// import CommentsSheet from '../../../../Components/CommentsSheet';
import BottomSheet, { BottomSheetMethods } from '../../../../Components/BottomSheet';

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

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f2f2f2' }}>
      <FlatList
        data={posts.filter(p => p.tab === 0)}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 50 }}
        renderItem={({ item }) => {
          const isExpanded = expandedPosts.includes(item.id);
          return (
            <View style={{ backgroundColor: '#fff', padding: 12, marginBottom: 8 }}>
              {/* Header */}
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Image source={{ uri: item.user.profilePhoto }} style={{ width: 50, height: 50, borderRadius: 25 }} />
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{item.user.name}</Text>
                  <Text style={{ color: 'gray', fontSize: 12 }}>@{item.user.username} · {item.date}</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <TouchableOpacity onPress={() => toggleExpand(item.id)}><Icon name="ellipsis-vertical" size={22} /></TouchableOpacity>
                  <TouchableOpacity><Icon name="bookmark-outline" size={22} /></TouchableOpacity>
                </View>
              </View>

              {/* Description */}
              <Text numberOfLines={isExpanded ? undefined : 3} style={{ marginVertical: 10, fontSize: 14, lineHeight: 20 }}>
                {item.postDescription}
              </Text>
              {!isExpanded && item.postDescription.length > 100 && (
                <TouchableOpacity onPress={() => toggleExpand(item.id)}><Text style={{ color: 'blue', marginBottom: 10 }}>More</Text></TouchableOpacity>
              )}

              {/* Images */}
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 10 }}>
                {item.images.map((img, idx) => (
                  <Image key={idx} source={{ uri: img }} style={{ width: width - 24, height: 200, borderRadius: 10, marginRight: 10 }} />
                ))}
              </ScrollView>

              {/* Actions */}
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12 }}>
                <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginRight: 20 }} onPress={() => { setCurrentUpvotes(item.upvotes); likesSheetRef.current?.expand(); }}>
                  <View style={{ borderWidth: 1, borderColor: '#000', borderRadius: 20, padding: 5, marginRight: 5 }}><Icon name="arrow-up" size={18} /></View>
                  <Text style={{ marginLeft: 5, fontSize: 14 }}>{item.upvotesCount}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginRight: 20 }} onPress={() => { setCurrentComments(item.comments); commentsSheetRef.current?.expand(); }}>
                  <Icon name="chatbubble-outline" size={22} />
                  <Text style={{ marginLeft: 5, fontSize: 14 }}>{item.commentsCount || (item.comments || []).length}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginRight: 20 }}>
                  <Icon name="repeat-outline" size={22} />
                  <Text style={{ marginLeft: 5, fontSize: 14 }}>{item.reposts}</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />

      <LikesSheet ref={likesSheetRef} data={currentUpvotes} />
      {/* <CommentsSheet ref={commentsSheetRef} comments={currentComments} onAddComment={() => {}} onAddReply={() => {}} /> */}
    </SafeAreaView>
  );
};

export default Trending;

// styles remain unchanged


// ... styles (unchanged) ...
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
  postContainer: {
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profilePhoto: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  userInfo: {
    flex: 1,
    marginLeft: 10,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  username: {
    color: 'gray',
    fontSize: 12,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  postDescription: {
    marginVertical: 10,
    fontSize: 14,
    lineHeight: 20,
  },
  imageScroll: {
    marginBottom: 10,
  },
  postImage: {
    width: width - 24,
    height: 200,
    borderRadius: 10,
    marginRight: 10,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  circleIcon: {
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 20,
    padding: 5,
    marginRight: 5,
  },
  actionCount: {
    marginLeft: 5,
    fontSize: 14,
  },
  // Modal styles
  modalBackground: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  bottomSheet: {
    width: '100%',
    maxHeight: '80%',
    backgroundColor: '#FFF',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 16,
    alignItems: 'center',
    gap: 14,
  },
  likesLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  separator: {
    width: '100%',
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 10,
  },
  searchBox: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 8,
    marginBottom: 10,
  },
  upvoteUserRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 342,
    paddingVertical: 7,
  },
  upvoteUserPhoto: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  userTextContainer: {
    flex: 1,
    marginHorizontal: 10,
    justifyContent: 'center',
  },
  upvoteUserName: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  upvoteUserDesignation: {
    fontSize: 12,
    color: 'gray',
  },
  followButton: {
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: '#6F8DE7',
  },
  followButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },

  dragBar: {
    width: 40,
    height: 4,
    backgroundColor: '#ccc',
    borderRadius: 2,
    marginVertical: 8,
  },
  commentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    width: 342,
    paddingVertical: 7,
  },
  commentPhoto: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  commentContent: {
    flex: 1,
    marginHorizontal: 10,
  },
  commentHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  commentName: { fontWeight: 'bold', fontSize: 14 },
  commentTime: { fontSize: 12, color: 'gray' },
  commentText: { fontSize: 14, marginVertical: 2 },
  replyText: { color: '#6F8DE7', marginTop: 4 },
  commentUpvote: { alignItems: 'center' },
  repliesContainer: { marginLeft: 50, marginTop: 4 },
  viewMoreReplies: { color: 'gray', marginBottom: 4, fontSize: 12 },
  commentInputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#ddd',
    padding: 8,
    width: '100%',
  },
  commentInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },
  repliesContainerFull: { marginLeft: 8, marginTop: 8, width: '100%' },
  replyRow: { flexDirection: 'row', marginBottom: 10, alignItems: 'flex-start' },
  nestedReplyRow: { flexDirection: 'row', marginBottom: 8, alignItems: 'flex-start' },
  commentActionsRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
});
