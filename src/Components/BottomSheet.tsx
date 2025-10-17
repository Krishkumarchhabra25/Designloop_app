// components/BottomSheet.tsx
import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import {
  View,
  Dimensions,
  StyleSheet,
  PanResponder,
  Animated as RNAnimated,
  TouchableWithoutFeedback,
} from 'react-native';

export interface BottomSheetMethods {
  expand: () => void;
  collapse: () => void;
}

interface BottomSheetProps {
  children: React.ReactNode;
  snapTo?: string | number; // e.g., '50%' or px value
  backgroundColor?: string;
  backDropColor?: string;
}

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const BottomSheet = forwardRef<BottomSheetMethods, BottomSheetProps>(
  ({ children, snapTo = '50%', backgroundColor = '#fff', backDropColor = 'rgba(0,0,0,0.5)' }, ref) => {
    const translateY = useRef(new RNAnimated.Value(SCREEN_HEIGHT)).current;
    const [visible, setVisible] = useState(false);

    const snapPoint = typeof snapTo === 'string' && snapTo.includes('%')
      ? SCREEN_HEIGHT * (1 - parseInt(snapTo) / 100)
      : typeof snapTo === 'number'
      ? SCREEN_HEIGHT - snapTo
      : SCREEN_HEIGHT / 2;

    useImperativeHandle(ref, () => ({
      expand: () => {
        setVisible(true);
        RNAnimated.spring(translateY, {
          toValue: snapPoint,
          useNativeDriver: true,
        }).start();
      },
      collapse: () => {
        RNAnimated.spring(translateY, {
          toValue: SCREEN_HEIGHT,
          useNativeDriver: true,
        }).start(() => setVisible(false));
      },
    }));

    const panResponder = useRef(
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderMove: (_, gestureState) => {
          if (gestureState.dy > 0) {
            translateY.setValue(snapPoint + gestureState.dy);
          }
        },
        onPanResponderRelease: (_, gestureState) => {
          if (gestureState.dy > 100) {
            RNAnimated.spring(translateY, {
              toValue: SCREEN_HEIGHT,
              useNativeDriver: true,
            }).start(() => setVisible(false));
          } else {
            RNAnimated.spring(translateY, {
              toValue: snapPoint,
              useNativeDriver: true,
            }).start();
          }
        },
      })
    ).current;

    if (!visible) return null;

    return (
      <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
        {/* Backdrop */}
        <TouchableWithoutFeedback
          onPress={() => ref && (ref as any).current?.collapse()}
        >
          <View style={[styles.backdrop, { backgroundColor: backDropColor }]} />
        </TouchableWithoutFeedback>

        {/* Sheet */}
        <RNAnimated.View
          style={[
            styles.sheet,
            {
              backgroundColor,
              transform: [{ translateY }],
            },
          ]}
          {...panResponder.panHandlers}
        >
          {children}
        </RNAnimated.View>
      </View>
    );
  }
);

export default BottomSheet;

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: SCREEN_HEIGHT,
    padding: 16,
  },
});
