// screens/Addpost/AddPostScreen.tsx
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';

const AddPostScreen = () => {
  const [postText, setPostText] = useState('');
  const { height: windowHeight } = useWindowDimensions();

  // Sample user data
  const user = {
    username: '@Sarthak_Hota',
    profilePhoto: 'https://i.pravatar.cc/150?img=12',
  };

  const handlePost = () => {
    if (postText.trim()) {
      console.log('Posting:', postText);
      // Add your post logic here
      setPostText('');
    }
  };

  // Calculate dynamic minHeight based on screen size
  const getTextInputHeight = () => {
    if (windowHeight < 600) {
      return 80; // Very small devices
    } else if (windowHeight < 700) {
      return 100; // Small devices
    } else if (windowHeight < 800) {
      return 120; // Medium devices
    } else {
      return 150; // Large devices
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      <View style={styles.mainContent}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.keyboardView}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.closeButton}>
              <Icon name="close" size={28} color="#000" />
            </TouchableOpacity>

            <View style={styles.userInfo}>
              <Image source={{ uri: user.profilePhoto }} style={styles.avatar} />
              <Text style={styles.username}>{user.username}</Text>
            </View>

            <TouchableOpacity style={styles.clockButton}>
              <Icon name="time-outline" size={24} color="#000" />
            </TouchableOpacity>
          </View>

          {/* Content Area */}
          <ScrollView 
            style={styles.content}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <TextInput
              style={[
                styles.textInput,
                { minHeight: getTextInputHeight() }
              ]}
              placeholder="Share your thoughts"
              placeholderTextColor="#999"
              multiline
              value={postText}
              onChangeText={setPostText}
              autoFocus
            />
          </ScrollView>

          {/* Bottom Actions - Always visible above tab bar */}
          <View style={styles.bottomContainer}>
            <View style={styles.actionsRow}>
              <TouchableOpacity style={styles.actionButton}>
                <Icon name="list-outline" size={24} color="#666" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton}>
                <Icon name="image-outline" size={24} color="#666" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton}>
                <Icon name="link-outline" size={24} color="#666" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton}>
                <Icon name="copy-outline" size={24} color="#666" />
              </TouchableOpacity>

              <View style={{ flex: 1 }} />

              <TouchableOpacity
                style={[
                  styles.postButton,
                  postText.trim() && styles.postButtonActive,
                ]}
                onPress={handlePost}
                disabled={!postText.trim()}
              >
                <Text
                  style={[
                    styles.postButtonText,
                    postText.trim() && styles.postButtonTextActive,
                  ]}
                >
                  Post
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
};

export default AddPostScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  mainContent: {
    flex: 1,
    marginBottom: Platform.OS === 'android' ? 60 : 80, // Space for bottom tab bar
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E5E5',
    backgroundColor: '#fff',
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginLeft: 8,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  username: {
    fontSize: 15,
    fontWeight: '500',
    color: '#000',
  },
  clockButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
    flexGrow: 1,
  },
  textInput: {
    fontSize: 16,
    color: '#000',
    lineHeight: 24,
    textAlignVertical: 'top',
  },
  bottomContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E5E5E5',
    backgroundColor: '#fff',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    marginRight: 12,
  },
  postButton: {
    paddingHorizontal: 32,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: '#E5E5E5',
  },
  postButtonActive: {
    backgroundColor: '#6F8DE7',
  },
  postButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#999',
  },
  postButtonTextActive: {
    color: '#fff',
  },
});