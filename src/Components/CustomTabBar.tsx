// components/CustomTabBar.tsx
import React from 'react';
import {
  View,
  TouchableOpacity,
  Pressable,
  StyleSheet,
  Platform,
  Image,
  Dimensions,
} from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');
const BAR_HEIGHT = 55;

type Props = BottomTabBarProps & {
  activeColor?: string;
};

const AVATAR_URI = 'https://i.pravatar.cc/300';

const CustomTabBar: React.FC<Props> = ({
  state,
  navigation,
  activeColor = '#6F8DE7',
}) => {
  const focusedIndex = state.index;

  // Helpers for clean readability
  const getIconColor = (index: number) =>
    focusedIndex === index ? '#6F8DE7' : '#222';

  const getButtonStyle = (index: number) => [
    styles.iconButton,
    focusedIndex === index && { backgroundColor: activeColor },
  ];

  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      {/* Main full-width bar */}
      <View style={styles.barContainer}>
        <View style={styles.sideRow}>
          {/* Home */}
          <TouchableOpacity
            onPress={() => navigation.navigate(state.routes[0].name)}
            activeOpacity={0.8}
            style={getButtonStyle(0)}
          >
            <Icon
              name={focusedIndex === 0 ? 'home' : 'home-outline'}
              size={22}
              color={getIconColor(0)}
            />
          </TouchableOpacity>

          {/* Search */}
          <TouchableOpacity
            onPress={() => navigation.navigate(state.routes[1].name)}
            activeOpacity={0.8}
            style={getButtonStyle(1)}
          >
            <Icon
              name={focusedIndex === 1 ? 'search' : 'search-outline'}
              size={22}
              color={getIconColor(1)}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.sideRow}>
          {/* Notifications */}
          <TouchableOpacity
            onPress={() => navigation.navigate(state.routes[3].name)}
            activeOpacity={0.8}
            style={getButtonStyle(3)}
          >
            <Icon
              name={
                focusedIndex === 3
                  ? 'notifications'
                  : 'notifications-outline'
              }
              size={22}
              color={getIconColor(3)}
            />
          </TouchableOpacity>

          {/* Profile */}
          <TouchableOpacity
            onPress={() => navigation.navigate(state.routes[4].name)}
            activeOpacity={0.9}
            style={styles.avatarWrapper}
          >
            <Image
              source={{ uri: AVATAR_URI }}
              style={[
                styles.avatar,
                focusedIndex === 4 && {
                  borderWidth: 2,
                  borderColor: activeColor,
                },
              ]}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Center + floating add button */}
      <View style={styles.centerWrapper} pointerEvents="box-none">
        <Pressable
          onPress={() => navigation.navigate(state.routes[2].name)}
          style={({ pressed }) => [
            styles.centerButton,
            pressed ? { opacity: 0.85 } : null,
          ]}
        >
          <View 
            style={[
              styles.centerSquare, 
              { 
                backgroundColor: focusedIndex === 2 ? activeColor : '#fff',
                borderColor: focusedIndex === 2 ? '#6F8DE7' : '#6F8DE7',
              }
            ]}
          >
            <Icon
              name="add"
              size={26}
              color={focusedIndex === 2 ? '#6F8DE7' : '#6F8DE7'}
            />
          </View>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 50,
  },
  barContainer: {
    width: '100%',
    height: BAR_HEIGHT,
    paddingTop: 16,
    paddingBottom: 15,
    paddingLeft: 25,
    paddingRight: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#DBDBDB',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -1 },
        shadowOpacity: 0.03,
        shadowRadius: 1,
      },
      android: { elevation: 1 },
    }),
  },
  sideRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 30,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  centerWrapper: {
    position: 'absolute',
    bottom: BAR_HEIGHT - 48,
    alignSelf: 'center',
    alignItems: 'center',
    zIndex: 60,
  },
  centerButton: {
    zIndex: 70,
    // Add shadow to make it pop
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
      },
      android: { elevation: 4 },
    }),
  },
  centerSquare: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    overflow: 'hidden',
    marginLeft: 6,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
});

export default CustomTabBar;