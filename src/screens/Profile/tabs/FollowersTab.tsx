import React, { useState } from 'react';
import { View, FlatList, Text, TextInput, Image, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const followers = [
  { id: '1', name: 'Marilyn Workman', desc: 'Designing Experiences, Not Just Screens' },
  { id: '2', name: 'Carter Philips', desc: 'Building Brands with Beautiful Interfaces' },
  { id: '3', name: 'Rayna Calzoni', desc: 'Where Strategy Meets Aesthetic' },
  { id: '4', name: 'Zain Levin', desc: 'Shaping Digital Journeys with Purpose' },
  { id: '5', name: 'Dulce Dorwart', desc: 'Design is My Language, Pixels Are My Voice' },
  { id: '6', name: 'Skylar Dias', desc: 'From Wireframes to Wow Moments' },
  { id: '7', name: 'Omar Workman', desc: 'Leading with Design, Creating with Passion' },
  { id: '8', name: 'Alex Morgan', desc: 'Turning Vision into Visuals' },
  { id: '9', name: 'Liam Peters', desc: 'Design with Emotion and Precision' },
  { id: '10', name: 'Sophia Blake', desc: 'Bringing Ideas to Life through Design' },
];

const FollowersTab = () => {
  const [searchText, setSearchText] = useState('');

  const filteredData = followers.filter(
    (item) =>
      item.name.toLowerCase().includes(searchText.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchText.toLowerCase())
  );

  const renderItem = ({ item }: any) => (
    <View style={styles.itemContainer}>
      <Image source={{ uri: 'https://via.placeholder.com/40' }} style={styles.avatar} />
      <View>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.desc}>{item.desc}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Search Box */}
      <View style={styles.searchWrapper}>
        <Ionicons name="search" size={20} color="#444" style={{ marginRight: 10 }} />
        <TextInput
          placeholder="Search"
          placeholderTextColor="#666"
          value={searchText}
          onChangeText={setSearchText}
          style={styles.searchInput}
        />
      </View>

      {/* Followers List */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 60 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: '#E9EEFB', // same as FollowingTab
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#000', // black visible text
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: '#E8E8E8',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  name: {
    fontWeight: '600',
    fontSize: 16,
    color: '#000',
  },
  desc: {
    color: '#666',
    fontSize: 13,
    marginTop: 2,
    flexWrap: 'wrap',
    maxWidth: '90%',
  },
});

export default FollowersTab;
