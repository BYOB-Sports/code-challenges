import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const INPUT_BORDER = "#E5E7EB";
const TEXT_MUTED = "#9CA3AF";

interface SocialSignInRowProps {
  onApplePress?: () => void;
  onGooglePress?: () => void;
}

export const SocialSignInRow: React.FC<SocialSignInRowProps> = ({
  onApplePress,
  onGooglePress,
}) => {
  return (
    <>
      <View style={styles.orRow}>
        <View style={styles.orLine} />
        <Text style={styles.orText}>OR</Text>
        <View style={styles.orLine} />
      </View>

      <View style={styles.socialRow}>
        <TouchableOpacity style={styles.socialCircle} onPress={onApplePress}>
          <Image
            source={require("../../assets/icons/google.png")}
            style={styles.socialIconImage}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialCircle} onPress={onGooglePress}>
          <Image
            source={require("../../assets/icons/apple.png")}
            style={styles.socialIconImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  orRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 28,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: INPUT_BORDER,
  },
  orText: {
    marginHorizontal: 16,
    fontSize: 13,
    color: TEXT_MUTED,
    fontWeight: "500",
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
  },
  socialCircle: {
    width: 56,
    height: 56,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: INPUT_BORDER,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 10,
  },
  socialIconImage: {
    width: 28,
    height: 28,
  },
});
