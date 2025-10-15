import React from 'react';
import { TouchableOpacity, Platform, GestureResponderEvent } from 'react-native';
import * as Haptics from 'react-native-haptic-feedback';

interface HapticTabProps {
  children: React.ReactNode;
  onPress?: (e: GestureResponderEvent) => void;
}

export const HapticTab = ({ children, onPress }: HapticTabProps) => {
  const handlePress = (e: GestureResponderEvent) => {
    if (Platform.OS === 'ios' || Platform.OS === 'android') {
      Haptics.trigger('impactLight', {
        enableVibrateFallback: true,
        ignoreAndroidSystemSettings: false,
      });
    }
    onPress?.(e);
  };

  return (
    <TouchableOpacity activeOpacity={0.7} onPress={handlePress}>
      {children}
    </TouchableOpacity>
  );
};
