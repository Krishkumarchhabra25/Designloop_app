import React, { useState, useRef } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Modal,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { posts as initialPosts } from '../../../../Components/json/PostJson';

const { width } = Dimensions.get('window');

const Trending = () => {
  const [posts, setPosts] = useState(initialPosts);
  const [expandedPosts, setExpandedPosts] = useState<string[]>([]);

  // Likes modal
  const [showLikesModal, setShowLikesModal] = useState(false);
  const [currentUpvotes, setCurrentUpvotes] = useState<any[]>([]);

  const [showCommentsModal, setShowCommentsModal] = useState(false);
  const [currentComments, setCurrentComments] = useState<any[]>([]);
  const [commentInputText, setCommentInputText] = useState('');
  const [replyInputText, setReplyInputText] = useState('');
  const [replyingToCommentId, setReplyingToCommentId] = useState<string | null>(null);

  const [replyingToUserName, setReplyingToUserName] = useState<string | null>(null);

  const [expandedRepliesMap, setExpandedRepliesMap] = useState<Record<string, boolean>>({});

const replyInputRef = useRef<TextInput | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedPosts((prev) =>
      prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]
    );
  };

  const openLikesModal = (upvotes: any[]) => {
    setCurrentUpvotes(upvotes || []);
    setShowLikesModal(true);
  };

  const openCommentsModal = (comments: any[]) => {
    const normalized = comments.map((c, idx) => ({
      id: c.id || `c-${Date.now()}-${idx}`,
      user: c.user,
      text: c.text,
      upvotes: c.upvotes || 0,
      replies: (c.replies || []).map((r: any, ridx: number) => ({
        id: r.id || `r-${Date.now()}-${idx}-${ridx}`,
        user: r.user,
        text: r.text,
        upvotes: r.upvotes || 0,
        replies: r.replies ? r.replies.map((rr: any, rridx: number) => ({
          id: rr.id || `rr-${Date.now()}-${idx}-${ridx}-${rridx}`,
          user: rr.user,
          text: rr.text,
          upvotes: rr.upvotes || 0,
        })) : [],
      })),
    }));

    setCurrentComments(normalized);
    setExpandedRepliesMap({});
    setShowCommentsModal(true);
  };

  const toggleReplies = (commentId: string) => {
    setExpandedRepliesMap((prev) => ({ ...prev, [commentId]: !prev[commentId] }));
  };

  // Add a top-level comment
  const addComment = () => {
    if (!commentInputText.trim()) return;
    const newComment = {
      id: `c-${Date.now()}`,
      user: { name: 'You', designation: 'Member', photo: 'https://i.pravatar.cc/150' },
      text: commentInputText.trim(),
      upvotes: 0,
      replies: [],
    };
    setCurrentComments((prev) => [newComment, ...prev]);
    setCommentInputText('');
  };

  // Add a reply to a comment (supports nested replies up to any level)
  const addReplyToComment = (commentId: string, text: string) => {
    if (!text.trim()) return;

    const newReply = {
      id: `r-${Date.now()}`,
      user: { name: 'You', designation: 'Member', photo: 'https://i.pravatar.cc/150' },
      text: text.trim(), // keeping mention text (e.g. "@Alice hi!") as part of reply text
      upvotes: 0,
      replies: [],
    };

    const updated = currentComments.map((c) => {
      if (c.id === commentId) {
        return { ...c, replies: [...(c.replies || []), newReply] };
      }

      // Also search one level deeper for nested replies and append there if an id matches
      const newReplies = (c.replies || []).map((r: any) => {
        if (r.id === commentId) {
          return { ...r, replies: [...(r.replies || []), newReply] };
        }
        return r;
      });

      return { ...c, replies: newReplies };
    });

    setCurrentComments(updated);
    setReplyInputText('');
    setReplyingToCommentId(null);
    setReplyingToUserName(null);
    setExpandedRepliesMap((prev) => ({ ...prev, [commentId]: true }));
  };

  // Close comments modal and optionally update the original posts array with new comments
  const closeCommentsModal = () => {
    setShowCommentsModal(false);
    // If you want to persist comments back to the posts array you can implement that here.
    // Reset reply state
    setReplyInputText('');
    setReplyingToCommentId(null);
    setReplyingToUserName(null);
  };

 
  const startReplying = (targetId: string, targetUserName: string) => {
    setReplyingToCommentId(targetId);
    setReplyingToUserName(targetUserName);
    setReplyInputText(`@${targetUserName} `);

    // Small delay to ensure TextInput is mounted/visible then focus
    setTimeout(() => {
      replyInputRef.current?.focus();
    }, 100);
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
         data={posts.filter((p) => p.tab === 0)}
  keyExtractor={(item) => item.id}
  contentContainerStyle={{ paddingTop: 0, paddingBottom: 50 }} // added paddingBottom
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
                    style={{ marginRight: 10 }}
                    onPress={() => toggleExpand(item.id)}
                  >
                    <Icon name="ellipsis-vertical" size={22} />
                  </TouchableOpacity>
                  <TouchableOpacity>
                    <Icon name="bookmark-outline" size={22} />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Post Description */}
              <Text
                numberOfLines={isExpanded ? undefined : 3}
                style={styles.postDescription}
              >
                {item.postDescription}
              </Text>

              {!isExpanded && item.postDescription.length > 100 && (
                <TouchableOpacity onPress={() => toggleExpand(item.id)}>
                  <Text style={{ color: 'blue', marginBottom: 10 }}>More</Text>
                </TouchableOpacity>
              )}

              {/* Post Images */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.imageScroll}
              >
                {item.images.map((img, index) => (
                  <Image key={index} source={{ uri: img }} style={styles.postImage} />
                ))}
              </ScrollView>

              {/* Actions Row */}
              <View style={styles.actionsRow}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => openLikesModal(item.upvotes)}
                >
                  <View style={styles.circleIcon}>
                    <Icon name="arrow-up" size={18} color="#000" />
                  </View>
                  <Text style={styles.actionCount}>{item.upvotesCount}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton} onPress={() => openCommentsModal(item.comments)}>
                  <Icon name="chatbubble-outline" size={22} />
                  <Text style={styles.actionCount}>{item.commentsCount || (item.comments || []).length}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                  <Icon name="repeat-outline" size={22} />
                  <Text style={styles.actionCount}>{item.reposts}</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />

      {/* Likes Bottom Sheet */}
      <Modal
        visible={showLikesModal}
        animationType="slide"
        transparent
        onRequestClose={() => setShowLikesModal(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.bottomSheet}>
            <Text style={styles.likesLabel}>Likes</Text>
            <View style={styles.separator} />

            <ScrollView style={{ width: '100%' }}>
              {/* Search Box */}
              <TextInput placeholder="Search" style={styles.searchBox} />

              {/* Upvote Users */}
              {currentUpvotes.map((user, index) => (
                <View key={index} style={styles.upvoteUserRow}>
                  <Image
                    source={{ uri: `https://i.pravatar.cc/150?img=${index + 10}` }}
                    style={styles.upvoteUserPhoto}
                  />
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={styles.upvoteUserName}>{user.name}</Text>
                    <Text style={styles.upvoteUserDesignation}>{user.designation}</Text>
                  </View>
                  <TouchableOpacity style={styles.followButton}>
                    <Text style={{ color: 'white' }}>Follow</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Comments Bottom Sheet */}
      <Modal
        visible={showCommentsModal}
        animationType="slide"
        transparent
        onRequestClose={closeCommentsModal}
      >
        <View style={styles.modalBackground}>
          <View style={styles.bottomSheet}>
            <View style={styles.dragBar} />
            <Text style={styles.likesLabel}>Comments</Text>
            <View style={styles.separator} />

            <FlatList
              data={currentComments}
              keyExtractor={(item) => item.id}
              style={{ width: '100%' }}
              renderItem={({ item }) => (
                <View style={styles.commentRow}>
                  <Image source={{ uri: item.user.photo || 'https://i.pravatar.cc/150' }} style={styles.commentPhoto} />
                  <View style={styles.commentContent}>
                    <View style={styles.commentHeaderRow}>
                      <Text style={styles.commentName}>{item.user.name}</Text>
                      <Text style={styles.commentTime}> · {item.upvotes} upvotes</Text>
                    </View>

                    <Text style={styles.commentText}>{item.text}</Text>

                    <View style={styles.commentActionsRow}>
                      <TouchableOpacity onPress={() => startReplying(item.id, item.user.name)}>
                        <Text style={styles.replyText}>Reply</Text>
                      </TouchableOpacity>

                      {item.replies?.length > 0 && (
                        <TouchableOpacity onPress={() => toggleReplies(item.id)}>
                          <Text style={[styles.replyText, { marginLeft: 12 }]}>
                            {expandedRepliesMap[item.id] ? `Hide ${item.replies.length} replies` : `View ${item.replies.length} replies`}
                          </Text>
                        </TouchableOpacity>
                      )}
                    </View>

                    {/* Render replies (one level deep). For deeper nesting, replies can themselves render their replies similarly. */}
                    {expandedRepliesMap[item.id] && item.replies?.length > 0 && (
                      <View style={styles.repliesContainerFull}>
                        {item.replies.map((r: any) => (
                          <View key={r.id} style={styles.replyRow}>
                            <Image source={{ uri: r.user.photo || 'https://i.pravatar.cc/150?img=5' }} style={styles.commentPhoto} />
                            <View style={{ flex: 1, marginLeft: 8 }}>
                              <Text style={styles.commentName}>{r.user.name}</Text>
                              <Text style={styles.commentText}>{r.text}</Text>

                              <View style={styles.commentActionsRow}>
                                <TouchableOpacity onPress={() => startReplying(r.id, r.user.name)}>
                                  <Text style={styles.replyText}>Reply</Text>
                                </TouchableOpacity>
                                {r.replies?.length > 0 && (
                                  <Text style={{ color: 'gray', marginLeft: 10 }}> · {r.replies.length} more</Text>
                                )}
                              </View>

                              {/* If r has nested replies and you want to show them, you can render them here recursively */}
                              {r.replies?.length > 0 && (
                                <View style={{ marginLeft: 12, marginTop: 6 }}>
                                  {r.replies.map((rr: any) => (
                                    <View key={rr.id} style={styles.nestedReplyRow}>
                                      <Image source={{ uri: rr.user.photo || 'https://i.pravatar.cc/150?img=8' }} style={styles.commentPhoto} />
                                      <View style={{ marginLeft: 8 }}>
                                        <Text style={styles.commentName}>{rr.user.name}</Text>
                                        <Text style={styles.commentText}>{rr.text}</Text>
                                      </View>
                                    </View>
                                  ))}
                                </View>
                              )}
                            </View>
                          </View>
                        ))}
                      </View>
                    )}
                  </View>
                </View>
              )}
            />

            {/* Reply input area */}
            <View style={styles.commentInputBar}>
              {/* Show a small pill that indicates who you're replying to, with a cancel button */}
              {replyingToUserName ? (
                <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 8 }}>
                  <Text style={{ color: '#6F8DE7', marginRight: 8 }}>Replying to @{replyingToUserName}</Text>
                  <TouchableOpacity
                    onPress={() => {
                      setReplyingToCommentId(null);
                      setReplyingToUserName(null);
                      setReplyInputText('');
                    }}
                  >
                    <Icon name="close-circle" size={20} />
                  </TouchableOpacity>
                </View>
              ) : null}

              <TextInput
               ref={(ref) => void (replyInputRef.current = ref)}

                placeholder={replyingToCommentId ? `Reply to @${replyingToUserName}` : 'Write a comment...'}
                style={styles.commentInput}
                value={replyingToCommentId ? replyInputText : commentInputText}
                onChangeText={(t) => replyingToCommentId ? setReplyInputText(t) : setCommentInputText(t)}
              />
              <TouchableOpacity
                onPress={() => {
                  if (replyingToCommentId) {
                    addReplyToComment(replyingToCommentId, replyInputText);
                  } else {
                    addComment();
                  }
                }}
              >
                <Icon name="arrow-up-circle" size={30} color="#6F8DE7" />
              </TouchableOpacity>
            </View>

            {/* Small close button */}
            <TouchableOpacity style={{ position: 'absolute', top: 12, right: 18 }} onPress={closeCommentsModal}>
              <Icon name="close" size={26} />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Trending;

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
