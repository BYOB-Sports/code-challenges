import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface CourtBottomBarProps {
  priceHourlyPeak: number;
  onPressBook: () => void;
}

export const CourtBottomBar: React.FC<CourtBottomBarProps> = ({
  priceHourlyPeak,
  onPressBook,
}) => {
  return (
    <View style={styles.fixedCtaContainer}>
      <View style={styles.ctaPriceContainer}>
        <Text style={styles.ctaPriceLabel}>Start from</Text>
        <Text style={styles.ctaPriceValue}>
          ${priceHourlyPeak.toFixed(2)}
          <Text style={styles.ctaPricePer}> / hr</Text>
        </Text>
      </View>
      <TouchableOpacity style={styles.bookReviewButton} onPress={onPressBook}>
        <Text style={styles.bookReviewButtonText}>Book Court</Text>
        <Feather name="arrow-right" size={20} color="#111" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  fixedCtaContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 18,
    paddingTop: 15,
    paddingBottom: Platform.OS === "ios" ? 35 : 15,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 15,
  },
  ctaPriceContainer: {
    paddingLeft: 5,
  },
  ctaPriceLabel: {
    color: "#777",
    fontSize: 12,
    textTransform: "uppercase",
    marginBottom: 2,
  },
  ctaPriceValue: {
    color: "#111",
    fontSize: 24,
    fontWeight: "800",
  },
  ctaPricePer: {
    fontSize: 14,
    color: "#777",
    fontWeight: "400",
  },
  bookReviewButton: {
    backgroundColor: "#D8F75A",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flex: 1,
    marginLeft: 15,
    justifyContent: "center",
  },
  bookReviewButtonText: {
    color: "#111",
    fontSize: 17,
    fontWeight: "700",
  },
});
