import React from "react";
import {
  ActivityIndicator,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

const BRAND_LIME = "#9FE60A";

interface PrimaryButtonProps {
  onPress: () => void;
  title: string;
  isLoading?: boolean;
  isDisabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  onPress,
  title,
  isLoading = false,
  isDisabled = false,
  style,
}) => {
  const disabled = isDisabled || isLoading;

  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.buttonDisabled, style]}
      disabled={disabled}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {isLoading ? (
        <ActivityIndicator color="#111111" />
      ) : (
        <Text style={styles.buttonText}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: BRAND_LIME,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#111111",
    fontSize: 16,
    fontWeight: "700",
  },
});
