import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";

interface CourtSearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onFilterPress?: () => void;
}

export const CourtSearchBar: React.FC<CourtSearchBarProps> = ({
  value,
  onChangeText,
  onFilterPress,
}) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.inputBox}>
        <Feather name="search" size={20} color="#6B7280" />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder="Search courts"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
        />
      </View>

      <TouchableOpacity
        style={styles.filterButton}
        activeOpacity={0.8}
        onPress={onFilterPress}
      >
        <Feather name="sliders" size={20} color="#111" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },

  inputBox: {
    flex: 1,
    height: 56,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: "#111",
    fontFamily: "Inter_400Regular",
  },

  filterButton: {
    width: 56,
    height: 56,
    borderRadius: 18,
    marginLeft: 12,
    backgroundColor: "#D8F75A",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
});
