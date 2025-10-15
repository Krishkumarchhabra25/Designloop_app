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
const BAR_HEIGHT = 55; // matches your "height: 60px" in the CSS

type Props = BottomTabBarProps & { activeColor?: string };

const AVATAR_URI = 'https://i.pravatar.cc/300';

const CustomTabBar: React.FC<Props> = ({ state, navigation, activeColor = '#6B7CFF' }) => {
  const focusedIndex = state.index;

  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      {/* Main full-width bar */}
      <View style={styles.barContainer}>
        <View style={styles.sideRow}>
          <TouchableOpacity
            onPress={() => navigation.navigate(state.routes[0].name)}
            style={styles.iconButton}
            activeOpacity={0.8}
          >
            <Icon name={focusedIndex === 0 ? 'home' : 'home-outline'} size={22} color={focusedIndex === 0 ? activeColor : '#222'} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate(state.routes[1].name)}
            style={styles.iconButton}
            activeOpacity={0.8}
          >
            <Icon name={focusedIndex === 1 ? 'search' : 'search-outline'} size={22} color={focusedIndex === 1 ? activeColor : '#222'} />
          </TouchableOpacity>
        </View>

        <View style={styles.sideRow}>
          <TouchableOpacity
            onPress={() => navigation.navigate(state.routes[3].name)}
            style={styles.iconButton}
            activeOpacity={0.8}
          >
            <Icon name={focusedIndex === 3 ? 'notifications' : 'notifications-outline'} size={22} color={focusedIndex === 3 ? activeColor : '#222'} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate(state.routes[4].name)}
            activeOpacity={0.9}
            style={styles.avatarWrapper}
          >
            <Image source={{ uri: AVATAR_URI }} style={styles.avatar} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Center + floating above the bar */}
      <View style={styles.centerWrapper} pointerEvents="box-none">
        <Pressable
          onPress={() => navigation.navigate(state.routes[2].name)}
          style={({ pressed }) => [styles.centerButton, pressed ? { opacity: 0.85 } : null]}
        >
          <View style={[styles.centerSquare, { borderColor: activeColor }]}>
            <Icon name="add" size={26} color={activeColor} />
          </View>
        </Pressable>

        {/* small dark indicator line under the center (like you showed) */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 0,                 // pin to bottom so bar occupies full width at bottom
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 50,
  },

  
  barContainer: {
    width: '100%',                     // full width
    height: BAR_HEIGHT,                // "60px"
    paddingTop: 16,                    // use paddingTop 16 (from your padding)
    paddingBottom: 15,                 // use paddingBottom 15
    paddingLeft: 25,   

    paddingRight: 25,                  // right padding 25
    flexDirection: 'row',
    justifyContent: 'space-between',   // center icons spaced like your screenshot
    alignItems: 'center',
    backgroundColor: '#fff',
    borderTopWidth: StyleSheet.hairlineWidth, // thin 0.5px top border
    borderTopColor: '#DBDBDB',
    // very light elevation for Android / iOS shadow
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: -1 }, shadowOpacity: 0.03, shadowRadius: 1 },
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
  },

  centerWrapper: {
    position: 'absolute',
    // This lifts the center button above the bar so it visually overlaps
    bottom: BAR_HEIGHT - 44, // tuned so it floats slightly above (adjust as needed)
    alignSelf: 'center',
    alignItems: 'center',
    zIndex: 60,
  },

  centerButton: {
    zIndex: 70,
  },

  // white rounded square with thin blue border (as you requested)
  centerSquare: {
    width: 40,
    height: 40,
    flexShrink:0,
    borderRadius: 12,
    backgroundColor: '#fff',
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
