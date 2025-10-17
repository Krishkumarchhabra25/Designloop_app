import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import {
  TextInput as RNTextInput,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
  Platform,
} from 'react-native';
import CancelIcon from '../SvgContainer/CancelIcon';

interface FormInputProps extends TextInputProps {
  label?: string | React.ReactNode;
  error?: string | undefined | null;
  onClear?: () => void;
  leftIcon?: React.ReactNode;
  testID?: string;
}

const FormInput = forwardRef<RNTextInput, FormInputProps>(
  ({ label, value, error, onClear, onChangeText, leftIcon, testID, ...props }, ref) => {
    const localRef = useRef<RNTextInput | null>(null);
    useImperativeHandle(ref, () => localRef.current as RNTextInput);

    const [internalValue, setInternalValue] = useState<string>((value as string) ?? '');
    const [showClear, setShowClear] = useState<boolean>(!!internalValue);

    useEffect(() => {
      setInternalValue((value as string) ?? '');
      setShowClear(!!(value as string));
    }, [value]);

    const handleTextChange = (text: string) => {
      setInternalValue(text);
      setShowClear(text.length > 0);
      onChangeText?.(text);
    };

    const handleClear = () => {
      setInternalValue('');
      setShowClear(false);
      onChangeText?.('');
      onClear?.();
      if (localRef.current && Platform.OS !== 'web') {
        localRef.current.focus();
      }
    };

    return (
      <View style={styles.container}>
        {label ? (
          <View style={styles.labelContainer}>
            {typeof label === 'string' ? <Text style={styles.label}>{label}</Text> : label}
          </View>
        ) : null}

        <View style={styles.inputWrapper}>
          {leftIcon ? <View style={styles.leftIconContainer}>{leftIcon}</View> : null}

          <TextInput
            ref={localRef}
            style={[
              styles.input,
              error ? styles.inputError : styles.inputDefault,
              leftIcon ? styles.inputWithLeftIcon : undefined,
            ]}
            value={internalValue}
            onChangeText={handleTextChange}
            placeholderTextColor="#737373"
            accessibilityLabel={typeof label === 'string' ? label : testID}
            testID={testID}
            {...props}
          />

          {showClear && (
            <TouchableOpacity
              onPress={handleClear}
              style={styles.clearBtn}
              accessibilityRole="button"
              accessibilityLabel="Clear input">
              <CancelIcon />
            </TouchableOpacity>
          )}
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}
      </View>
    );
  }
);

FormInput.displayName = 'FormInput';

export default FormInput;

const styles = StyleSheet.create({
  container: { marginBottom: 16 },

  labelContainer: { marginBottom: 6 },
  label: { fontSize: 14, color: '#000' },

  inputWrapper: { position: 'relative', justifyContent: 'center' },

  /** 🔹 Updated unified input styling */
  input: {
    height: 52,
    paddingHorizontal: 14,
    paddingRight: 40,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    fontFamily: 'Graphik Trial',
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 20,
    color: '#000', // ✅ visible text
  },

  inputWithLeftIcon: { paddingLeft: 40 },
  inputDefault: { borderWidth: 1, borderColor: '#6F8DE7' },
  inputError: { borderWidth: 1, borderColor: '#ff4d4d' },

  leftIconContainer: {
    position: 'absolute',
    left: 10,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },

  clearBtn: { position: 'absolute', right: 10, top: 14 },

  error: { color: '#ff4d4d', fontSize: 12, marginTop: 4 },
});
