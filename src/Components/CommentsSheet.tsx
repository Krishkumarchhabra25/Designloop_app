// components/CommentsSheet.tsx
import React, { forwardRef, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import BottomSheet, { BottomSheetMethods } from './BottomSheet';

interface Reply {
  id: string;
  user: {
    name: string;
    profilePhoto: string;
  };
  text: string;
  time: string;
  upvotes: number;
}

interface Comment {
  id: string;
  user: {
    name: string;
    profilePhoto: string;
  };
  text: string;
  time: string;
  upvotes: number;
  replies?: Reply[];
}

interface CommentsSheetProps {
  comments: Comment[];
  onAddComment: (text: string) => void;
  onAddReply: (commentId: string, text: string) => void;
}

const CommentsSheet = forwardRef<BottomSheetMethods, CommentsSheetProps>(
  ({ comments, onAddComment, onAddReply }, ref) => {
    const [commentText, setCommentText] = useState('');
    const [replyingTo, setReplyingTo] = useState<string | null>(null);
    const [expandedComments, setExpandedComments] = useState<string[]>([]);
    const [upvotedComments, setUpvotedComments] = useState<string[]>([]);

    // Reset state when comments change
    React.useEffect(() => {
      setCommentText('');
      setReplyingTo(null);
      setExpandedComments([]);
    }, [comments]);

    const toggleExpand = (commentId: string) => {
      setExpandedComments((prev) =>
        prev.includes(commentId)
          ? prev.filter((id) => id !== commentId)
          : [...prev, commentId]
      );
    };

    const toggleUpvote = (commentId: string) => {
      setUpvotedComments((prev) =>
        prev.includes(commentId)
          ? prev.filter((id) => id !== commentId)
          : [...prev, commentId]
      );
    };

    const handleSendComment = () => {
      if (commentText.trim()) {
        if (replyingTo) {
          onAddReply(replyingTo, commentText);
          setReplyingTo(null);
        } else {
          onAddComment(commentText);
        }
        setCommentText('');
      }
    };

    const renderReply = (reply: Reply) => (
      <View key={reply.id} style={styles.replyRow}>
        <Image source={{ uri: reply.user.profilePhoto }} style={styles.replyPhoto} />
        <View style={styles.replyContent}>
          <View style={styles.replyHeader}>
            <Text style={styles.replyName}>{reply.user.name}</Text>
            <Text style={styles.replyTime}> {reply.time}</Text>
          </View>
          <Text style={styles.replyText}>{reply.text}</Text>
          <TouchableOpacity>
            <Text style={styles.replyButton}>Reply</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.upvoteContainer}>
          <TouchableOpacity
            style={styles.upvoteButton}
            onPress={() => toggleUpvote(reply.id)}
          >
            <View style={styles.upvoteCircle}>
              <Icon
                name={upvotedComments.includes(reply.id) ? 'arrow-up' : 'arrow-up-outline'}
                size={14}
                color={upvotedComments.includes(reply.id) ? '#6F8DE7' : '#000'}
              />
            </View>
          </TouchableOpacity>
          <Text style={styles.upvoteCount}>{reply.upvotes}</Text>
        </View>
      </View>
    );

    const renderComment = ({ item }: { item: Comment }) => {
      const isExpanded = expandedComments.includes(item.id);
      const hasReplies = item.replies && item.replies.length > 0;

      return (
        <View style={styles.commentContainer}>
          <View style={styles.commentRow}>
            <Image source={{ uri: item.user.profilePhoto }} style={styles.commentPhoto} />
            <View style={styles.commentContent}>
              <View style={styles.commentHeader}>
                <Text style={styles.commentName}>{item.user.name}</Text>
                <Text style={styles.commentTime}> {item.time}</Text>
              </View>
              <Text style={styles.commentText}>{item.text}</Text>
              <TouchableOpacity onPress={() => setReplyingTo(item.id)}>
                <Text style={styles.replyButton}>Reply</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.upvoteContainer}>
              <TouchableOpacity
                style={styles.upvoteButton}
                onPress={() => toggleUpvote(item.id)}
              >
                <View style={styles.upvoteCircle}>
                  <Icon
                    name={upvotedComments.includes(item.id) ? 'arrow-up' : 'arrow-up-outline'}
                    size={16}
                    color={upvotedComments.includes(item.id) ? '#6F8DE7' : '#000'}
                  />
                </View>
              </TouchableOpacity>
              <Text style={styles.upvoteCount}>{item.upvotes}</Text>
            </View>
          </View>

          {/* Replies */}
          {hasReplies && (
            <View style={styles.repliesContainer}>
              {!isExpanded && item.replies!.length > 0 && (
                <TouchableOpacity onPress={() => toggleExpand(item.id)}>
                  <Text style={styles.viewRepliesText}>
                    View {item.replies!.length} more {item.replies!.length === 1 ? 'reply' : 'replies'}
                  </Text>
                </TouchableOpacity>
              )}
              {isExpanded && item.replies!.map((reply) => renderReply(reply))}
            </View>
          )}
        </View>
      );
    };

    return (
      <BottomSheet
        ref={ref}
        snapPoints={['95%']}
        backgroundColor="#fff"
        showDragHandle
        enableScroll={false}
      >
        <View style={styles.sheetContent}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Comments</Text>
          </View>

          {/* Comments List */}
          <FlatList
            data={comments}
            keyExtractor={(item) => item.id}
            renderItem={renderComment}
            showsVerticalScrollIndicator={true}
            scrollEnabled={true}
            style={styles.commentsList}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Icon name="chatbubble-outline" size={48} color="#CCC" />
                <Text style={styles.emptyText}>No comments yet</Text>
                <Text style={styles.emptySubtext}>Be the first to comment</Text>
              </View>
            }
          />

          {/* Input Bar - Always at bottom */}
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
          >
            <View style={styles.inputContainer}>
              {replyingTo && (
                <View style={styles.replyingToBar}>
                  <Text style={styles.replyingToText}>
                    Replying to {comments.find((c) => c.id === replyingTo)?.user.name}
                  </Text>
                  <TouchableOpacity onPress={() => setReplyingTo(null)}>
                    <Icon name="close-circle" size={20} color="#999" />
                  </TouchableOpacity>
                </View>
              )}
              <View style={styles.inputRow}>
                <Image
                  source={{ uri: 'https://i.pravatar.cc/150?img=8' }}
                  style={styles.inputAvatar}
                />
                <TextInput
                  style={styles.input}
                  placeholder={replyingTo ? "Write a reply..." : "@sarthak_Hota Thank you for your time"}
                  placeholderTextColor="#999"
                  value={commentText}
                  onChangeText={setCommentText}
                  multiline
                />
                <TouchableOpacity
                  style={styles.sendButton}
                  onPress={handleSendComment}
                  disabled={!commentText.trim()}
                >
                  <Icon
                    name="send"
                    size={22}
                    color={commentText.trim() ? '#6F8DE7' : '#999'}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </BottomSheet>
    );
  }
);

export default CommentsSheet;

const styles = StyleSheet.create({
  sheetContent: {
    flex: 1,
  },
  commentsList: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  listContent: {
    paddingBottom: 20,
  },
  commentContainer: {
    marginBottom: 20,
  },
  commentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  commentPhoto: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  commentContent: {
    flex: 1,
    marginLeft: 12,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  commentName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  commentTime: {
    fontSize: 13,
    color: '#666',
  },
  commentText: {
    fontSize: 14,
    color: '#000',
    lineHeight: 20,
    marginBottom: 6,
  },
  replyButton: {
    fontSize: 13,
    color: '#6F8DE7',
    fontWeight: '500',
  },
  upvoteContainer: {
    alignItems: 'center',
    marginLeft: 8,
  },
  upvoteButton: {
    marginBottom: 4,
  },
  upvoteCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  upvoteCount: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  repliesContainer: {
    marginLeft: 56,
    marginTop: 12,
  },
  viewRepliesText: {
    fontSize: 13,
    color: '#6F8DE7',
    fontWeight: '500',
    marginBottom: 12,
  },
  replyRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  replyPhoto: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  replyContent: {
    flex: 1,
    marginLeft: 10,
  },
  replyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
  },
  replyName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#000',
  },
  replyTime: {
    fontSize: 12,
    color: '#666',
  },
  replyText: {
    fontSize: 13,
    color: '#000',
    lineHeight: 18,
    marginBottom: 4,
  },
  inputContainer: {
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  replyingToBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#F0F2F5',
    borderRadius: 8,
    marginBottom: 8,
    marginHorizontal: 4,
  },
  replyingToText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#000',
    paddingVertical: 8,
  },
  sendButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
});