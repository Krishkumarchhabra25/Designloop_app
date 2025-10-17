// components/LikesSheet.tsx
import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { View, Text, FlatList, Image, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import BottomSheet, { BottomSheetMethods } from './BottomSheet';

interface User {
  name: string;
  designation: string;
  photo?: string;
}

interface LikesSheetProps {
  data: User[];
}

const LikesSheet = forwardRef<BottomSheetMethods, LikesSheetProps>(({ data }, ref) => {
  const sheetRef = useRef<BottomSheetMethods>(null);
  const [searchText, setSearchText] = useState('');

  useImperativeHandle(ref, () => ({
    expand: () => sheetRef.current?.expand(),
    collapse: () => sheetRef.current?.collapse(),
  }));

  const filteredData = data.filter(user =>
    user.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <BottomSheet ref={sheetRef} snapTo="50%" backgroundColor="#fff" backDropColor="rgba(0,0,0,0.5)">
      <Text style={styles.title}>Likes</Text>
      <View style={styles.separator} />
      <TextInput
        placeholder="Search"
        style={styles.searchBox}
        value={searchText}
        onChangeText={setSearchText}
      />
      <FlatList
        data={filteredData}
        keyExtractor={(item, index) => `${item.name}-${index}`}
        renderItem={({ item, index }) => (
          <View style={styles.userRow}>
            <Image source={{ uri: item.photo || `https://i.pravatar.cc/150?img=${index + 10}` }} style={styles.userPhoto} />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.userName}>{item.name}</Text>
              <Text style={styles.userDesignation}>{item.designation}</Text>
            </View>
            <TouchableOpacity style={styles.followButton}>
              <Text style={styles.followButtonText}>Follow</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </BottomSheet>
  );
});

export default LikesSheet;

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: 'bold' },
  separator: { height: 1, backgroundColor: '#ddd', marginVertical: 10 },
  searchBox: { width: '100%', borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 8, marginBottom: 10 },
  userRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 7 },
  userPhoto: { width: 40, height: 40, borderRadius: 20 },
  userName: { fontWeight: 'bold', fontSize: 14 },
  userDesignation: { fontSize: 12, color: 'gray' },
  followButton: { padding: 10, borderRadius: 10, backgroundColor: '#6F8DE7', justifyContent: 'center', alignItems: 'center' },
  followButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
});
