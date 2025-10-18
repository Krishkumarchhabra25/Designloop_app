// components/BottomSheet.tsx
import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import {
  View,
  Dimensions,
  StyleSheet,
  PanResponder,
  Animated as RNAnimated,
  TouchableWithoutFeedback,
  ScrollView,
  Keyboard,
} from 'react-native';

export interface BottomSheetMethods {
  expand: () => void;
  collapse: () => void;
}

export interface BottomSheetProps {
  children: React.ReactNode;
  snapPoints?: string[]; // e.g., ['25%', '50%', '90%']
  backgroundColor?: string;
  backDropColor?: string;
  enablePanDownToClose?: boolean;
  showDragHandle?: boolean;
  enableScroll?: boolean; // New prop to control internal scrolling
}

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const BottomSheet = forwardRef<BottomSheetMethods, BottomSheetProps>(
  (
    {
      children,
      snapPoints = ['50%', '90%'],
      backgroundColor = '#fff',
      backDropColor = 'rgba(0,0,0,0.5)',
      enablePanDownToClose = true,
      showDragHandle = true,
    },
    ref
  ) => {
    const translateY = useRef(new RNAnimated.Value(SCREEN_HEIGHT)).current;
    const [visible, setVisible] = useState(false);
    const [currentSnapIndex, setCurrentSnapIndex] = useState(0);
    const scrollViewRef = useRef<ScrollView>(null);
    const [scrollEnabled, setScrollEnabled] = useState(true);

    // Convert snap points to pixel values
    const snapPointsPixels = snapPoints.map((point) => {
      if (typeof point === 'string' && point.includes('%')) {
        return SCREEN_HEIGHT * (1 - parseInt(point) / 100);
      }
      return SCREEN_HEIGHT - (typeof point === 'number' ? point : 0);
    });

    useImperativeHandle(ref, () => ({
      expand: () => {
        setVisible(true);
        setCurrentSnapIndex(0);
        // Small delay to ensure visibility is set before animation
        setTimeout(() => {
          RNAnimated.spring(translateY, {
            toValue: snapPointsPixels[0],
            useNativeDriver: true,
            bounciness: 8,
          }).start();
        }, 50);
      },
      collapse: () => {
        Keyboard.dismiss();
        RNAnimated.timing(translateY, {
          toValue: SCREEN_HEIGHT,
          duration: 250,
          useNativeDriver: true,
        }).start(() => {
          setVisible(false);
          setCurrentSnapIndex(0);
        });
      },
    }));

    const panResponder = useRef(
      PanResponder.create({
        onStartShouldSetPanResponder: () => false,
        onMoveShouldSetPanResponder: (_, gestureState) => {
          // Only allow dragging from the top handle area or when scrolled to top
          const isDraggingDown = gestureState.dy > 5;
          const isDraggingUp = gestureState.dy < -5;
          
          return Math.abs(gestureState.dy) > 5;
        },
        onPanResponderGrant: () => {
          setScrollEnabled(false);
        },
        onPanResponderMove: (_, gestureState) => {
          const currentSnap = snapPointsPixels[currentSnapIndex];
          const newY = currentSnap + gestureState.dy;

          // Only allow dragging within bounds
          if (newY >= snapPointsPixels[snapPointsPixels.length - 1] && newY <= SCREEN_HEIGHT) {
            translateY.setValue(newY);
          }
        },
        onPanResponderRelease: (_, gestureState) => {
          setScrollEnabled(true);
          const currentSnap = snapPointsPixels[currentSnapIndex];

          // Determine which snap point to go to
          if (gestureState.dy > 50) {
            // Dragging down
            if (enablePanDownToClose && currentSnapIndex === snapPointsPixels.length - 1) {
              // Close if at the last snap point
              RNAnimated.timing(translateY, {
                toValue: SCREEN_HEIGHT,
                duration: 250,
                useNativeDriver: true,
              }).start(() => {
                setVisible(false);
                setCurrentSnapIndex(0);
              });
            } else if (currentSnapIndex < snapPointsPixels.length - 1) {
              // Go to next snap point
              const nextIndex = currentSnapIndex + 1;
              setCurrentSnapIndex(nextIndex);
              RNAnimated.spring(translateY, {
                toValue: snapPointsPixels[nextIndex],
                useNativeDriver: true,
                bounciness: 8,
              }).start();
            } else {
              // Bounce back
              RNAnimated.spring(translateY, {
                toValue: currentSnap,
                useNativeDriver: true,
                bounciness: 8,
              }).start();
            }
          } else if (gestureState.dy < -50 && currentSnapIndex > 0) {
            // Dragging up - go to previous snap point
            const prevIndex = currentSnapIndex - 1;
            setCurrentSnapIndex(prevIndex);
            RNAnimated.spring(translateY, {
              toValue: snapPointsPixels[prevIndex],
              useNativeDriver: true,
              bounciness: 8,
            }).start();
          } else {
            // Bounce back to current snap
            RNAnimated.spring(translateY, {
              toValue: currentSnap,
              useNativeDriver: true,
              bounciness: 8,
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
          onPress={() => {
            if (ref && typeof ref !== 'function') {
              ref.current?.collapse();
            }
          }}
        >
          <RNAnimated.View
            style={[
              styles.backdrop,
              {
                backgroundColor: backDropColor,
                opacity: translateY.interpolate({
                  inputRange: [snapPointsPixels[0], SCREEN_HEIGHT],
                  outputRange: [1, 0],
                }),
              },
            ]}
          />
        </TouchableWithoutFeedback>

        {/* Sheet */}
        <RNAnimated.View
          style={[
            styles.sheet,
            {
              backgroundColor,
              transform: [{ translateY }],
              maxHeight: SCREEN_HEIGHT * 0.95,
            },
          ]}
        >
          {/* Drag Handle */}
          <View style={styles.handleContainer} {...panResponder.panHandlers}>
            {showDragHandle && <View style={styles.dragHandle} />}
          </View>

          {/* Content */}
          <ScrollView
            ref={scrollViewRef}
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={true}
            scrollEnabled={scrollEnabled}
            bounces={true}
            keyboardShouldPersistTaps="handled"
          >
            {children}
          </ScrollView>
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
    left: 0,
    right: 0,
    width: '100%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
  },
  handleContainer: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 12,
  },
  dragHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#D1D5DB',
    borderRadius: 2,
  },
  scrollView: {
    flex: 1,
    width: '100%',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
});