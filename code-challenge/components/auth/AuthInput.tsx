import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  ColorValue,
  StyleSheet,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";

interface AuthInputProps extends TextInputProps {
  iconName: keyof typeof Feather.glyphMap;
  iconColor?: ColorValue;
  isPassword?: boolean;
  value: string;
}

const INPUT_BORDER = "#E5E7EB";
const ICON_COLOR = "#9CA3AF";
const TEXT_COLOR = "#0F172A";
const BG_INPUT = "#F9FAFB";

const AuthInput: React.FC<AuthInputProps> = ({
  iconName,
  iconColor = ICON_COLOR,
  isPassword = false,
  value,
  secureTextEntry,
  ...rest
}) => {
  const [showPassword, setShowPassword] = React.useState(false);

  const finalSecureEntry = isPassword ? !showPassword : secureTextEntry;

  return (
    <View style={styles.container}>
      <View style={styles.inputWrapper}>
        <Feather
          name={iconName}
          size={20}
          color={iconColor}
          style={styles.icon}
        />

        <TextInput
          value={value}
          style={styles.input}
          placeholderTextColor={ICON_COLOR}
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry={finalSecureEntry}
          {...rest}
        />

        {isPassword && (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.visibilityToggle}
          >
            <Feather
              name={showPassword ? "eye" : "eye-off"}
              size={20}
              color={iconColor}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: INPUT_BORDER,
    backgroundColor: BG_INPUT,
    paddingHorizontal: 14,
    height: 54,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: TEXT_COLOR,
    height: "100%",
  },
  visibilityToggle: {
    paddingLeft: 8,
  },
});

export default AuthInput;
