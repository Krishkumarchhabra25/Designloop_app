// SocialButton.tsx
import React from 'react';
import {
  GestureResponderEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface SocialIconButtonProps {
  icon?: React.ReactNode;
  text?: string;              // made optional
  onPress?: (event: GestureResponderEvent) => void;
  useGradient?: boolean;
  disabled?: boolean;
  loading?: boolean;          // new prop for loading state
}

const SocialIconButton: React.FC<SocialIconButtonProps> = ({
  icon,
  text = '',                 // default fallback
  onPress,
  useGradient = false,
  disabled = false,
  loading = false,
}) => {
  const ButtonContent = () => (
    <View style={styles.inner}>
      {icon}
      {loading ? (
        <ActivityIndicator />
      ) : (
        <Text
          style={[styles.text, useGradient && styles.whiteText]}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {text}
        </Text>
      )}
    </View>
  );

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={styles.wrapper}
      disabled={disabled || loading}
    >
      {useGradient ? (
        <LinearGradient
          colors={[
            '#9B84DF',
            '#698CFF',
            'rgba(89, 132, 245, 0.96)',
            '#6F8DE7',
            '#9F84DA',
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          locations={[-0.0366, 0.1676, 0.4116, 0.7863, 0.9949]}
          style={styles.gradient}
        >
          <ButtonContent />
        </LinearGradient>
      ) : (
        <View style={styles.nonGradient}>
          <ButtonContent />
        </View>
      )}
    </TouchableOpacity>
  );
};

export default SocialIconButton;

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    maxWidth: 343,
    borderRadius: 100,
    overflow: 'hidden',
  },
  gradient: {
    borderRadius: 100,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nonGradient: {
    backgroundColor: '#fff',
    borderColor: '#9B84DF',
    borderWidth: 1,
    borderRadius: 100,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
  },
  whiteText: {
    color: '#fff',
  },
});
