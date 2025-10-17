// // components/CommentsSheet.tsx
// import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
// import { View, Text, FlatList, Image, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
// import Icon from 'react-native-vector-icons/Ionicons';
// import BottomSheet, { BottomSheetMethods } from './BottomSheet';

// interface User { name: string; photo?: string; designation?: string; }
// interface Comment { id: string; user: User; text: string; upvotes: number; replies?: Comment[]; }

// interface CommentsSheetProps {
//   comments: Comment[];
//   onAddComment?: (text: string) => void;
//   onAddReply?: (commentId: string, text: string) => void;
// }

// const CommentsSheet = forwardRef<BottomSheetMethods, CommentsSheetProps>(
//   ({ comments, onAddComment, onAddReply }, ref) => {
//     const sheetRef = useRef<BottomSheetMethods>(null);
//     const [replyingToCommentId, setReplyingToCommentId] = useState<string | null>(null);
//     const [replyingToUserName, setReplyingToUserName] = useState<string | null>(null);
//     const [replyInputText, setReplyInputText] = useState('');
//     const [commentInputText, setCommentInputText] = useState('');
//     const [expandedRepliesMap, setExpandedRepliesMap] = useState<Record<string, boolean>>({});
//     const replyInputRef = useRef<TextInput | null>(null);

//     useImperativeHandle(ref, () => ({
//       expand: () => sheetRef.current?.expand(),
//       collapse: () => sheetRef.current?.collapse(),
//     }));

//     const toggleReplies = (commentId: string) => setExpandedRepliesMap(prev => ({ ...prev, [commentId]: !prev[commentId] }));

//     const startReplying = (commentId: string, userName: string) => {
//       setReplyingToCommentId(commentId);
//       setReplyingToUserName(userName);
//       setReplyInputText(`@${userName} `);
//       setTimeout(() => replyInputRef.current?.focus(), 100);
//     };

//     const handleSend = () => {
//       if (replyingToCommentId) {
//         onAddReply?.(replyingToCommentId, replyInputText);
//         setReplyInputText('');
//         setReplyingToCommentId(null);
//         setReplyingToUserName(null);
//       } else {
//         onAddComment?.(commentInputText);
//         setCommentInputText('');
//       }
//     };

//     const renderReplies = (replies: Comment[], level = 1) =>
//       replies.map(r => (
//         <View key={r.id} style={{ marginLeft: 12 * level, marginTop: 6 }}>
//           <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
//             <Image source={{ uri: r.user.photo || 'https://i.pravatar.cc/150' }} style={styles.commentPhoto} />
//             <View style={{ flex: 1, marginLeft: 8 }}>
//               <Text style={styles.commentName}>{r.user.name}</Text>
//               <Text style={styles.commentText}>{r.text}</Text>
//               {r.replies && r.replies.length > 0 && renderReplies(r.replies, level + 1)}
//             </View>
//           </View>
//         </View>
//       ));

//     return (
//       <BottomSheet ref={sheetRef} snapTo="80%" backgroundColor="#fff" backDropColor="rgba(0,0,0,0.5)">
//         <View style={styles.dragBar} />
//         <Text style={styles.title}>Comments</Text>
//         <View style={styles.separator} />

//         <FlatList
//           data={comments}
//           keyExtractor={item => item.id}
//           renderItem={({ item }) => (
//             <View style={styles.commentRow}>
//               <Image source={{ uri: item.user.photo || 'https://i.pravatar.cc/150' }} style={styles.commentPhoto} />
//               <View style={styles.commentContent}>
//                 <View style={styles.commentHeaderRow}>
//                   <Text style={styles.commentName}>{item.user.name}</Text>
//                   <Text style={styles.commentTime}> · {item.upvotes} upvotes</Text>
//                 </View>
//                 <Text style={styles.commentText}>{item.text}</Text>
//                 <View style={styles.commentActionsRow}>
//                   <TouchableOpacity onPress={() => startReplying(item.id, item.user.name)}>
//                     <Text style={styles.replyText}>Reply</Text>
//                   </TouchableOpacity>
//                   {item.replies?.length > 0 && (
//                     <TouchableOpacity onPress={() => toggleReplies(item.id)}>
//                       <Text style={[styles.replyText, { marginLeft: 12 }]}>
//                         {expandedRepliesMap[item.id] ? `Hide ${item.replies.length} replies` : `View ${item.replies.length} replies`}
//                       </Text>
//                     </TouchableOpacity>
//                   )}
//                 </View>
//                 {expandedRepliesMap[item.id] && item.replies?.length > 0 && renderReplies(item.replies)}
//               </View>
//             </View>
//           )}
//         />

//         <View style={styles.commentInputBar}>
//           {replyingToUserName && (
//             <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 8 }}>
//               <Text style={{ color: '#6F8DE7', marginRight: 8 }}>Replying to @{replyingToUserName}</Text>
//               <TouchableOpacity
//                 onPress={() => { setReplyingToCommentId(null); setReplyingToUserName(null); setReplyInputText(''); }}
//               >
//                 <Icon name="close-circle" size={20} />
//               </TouchableOpacity>
//             </View>
//           )}
//           <TextInput
//             ref={ref => void (replyInputRef.current = ref)}
//             placeholder={replyingToCommentId ? `Reply to @${replyingToUserName}` : 'Write a comment...'}
//             style={styles.commentInput}
//             value={replyingToCommentId ? replyInputText : commentInputText}
//             onChangeText={t => replyingToCommentId ? setReplyInputText(t) : setCommentInputText(t)}
//           />
//           <TouchableOpacity onPress={handleSend}>
//             <Icon name="arrow-up-circle" size={30} color="#6F8DE7" />
//           </TouchableOpacity>
//         </View>
//       </BottomSheet>
//     );
//   }
// );

// export default CommentsSheet;

// const styles = StyleSheet.create({
//   dragBar: { width: 40, height: 4, backgroundColor: '#ccc', borderRadius: 2, marginVertical: 8 },
//   title: { fontSize: 18, fontWeight: 'bold' },
//   separator: { height: 1, backgroundColor: '#ddd', marginVertical: 10 },
//   commentRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12, width: '100%', paddingVertical: 7 },
//   commentPhoto: { width: 40, height: 40, borderRadius: 20 },
//   commentContent: { flex: 1, marginHorizontal: 10 },
//   commentHeaderRow: { flexDirection: 'row', alignItems: 'center' },
//   commentName: { fontWeight: 'bold', fontSize: 14 },
//   commentTime: { fontSize: 12, color: 'gray' },
//   commentText: { fontSize: 14, marginVertical: 2 },
//   replyText: { color: '#6F8DE7', marginTop: 4 },
//   commentInputBar: { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, borderColor: '#ddd', padding: 8, width: '100%' },
//   commentInput: { flex: 1, borderWidth: 1, borderColor: '#ddd', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6, marginRight: 8 },
//   commentActionsRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
// });
