import { CourtType } from "@/utils/courtImages";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface CourtHeaderBlockProps {
  court: CourtType;
}

export const CourtHeaderBlock: React.FC<CourtHeaderBlockProps> = ({
  court,
}) => {
  return (
    <>
      <Text style={styles.title}>{court.name}</Text>

      <View style={styles.rowLocation}>
        <Feather name="map-pin" size={16} color="#9CA3AF" />
        <Text style={styles.locationText}>{court.address}</Text>
      </View>

      <View style={styles.rowSpace}>
        <View style={styles.tagContainer}>
          <Text style={styles.tag}>{court.surface_type}</Text>
        </View>

        <View style={styles.ratingRow}>
          <Feather name="star" size={18} color="#FBBF24" />
          <Text style={styles.ratingText}>{court.rating ?? "4.5"}</Text>
        </View>
      </View>

      <Text style={styles.price}>
        ${court.price_hourly_peak.toFixed(2)}
        <Text style={styles.perHour}> / hour (peak)</Text>
      </Text>
    </>
  );
};

const styles = StyleSheet.create({
  title: {
    color: "#0F172A",
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    marginBottom: 6,
    letterSpacing: -0.2,
  },
  rowLocation: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  locationText: {
    color: "#6B7280",
    marginLeft: 6,
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  rowSpace: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  tagContainer: {
    alignSelf: "flex-start",
    backgroundColor: "#D8F75A",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  tag: {
    color: "#111827",
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: "rgba(251, 191, 36, 0.12)",
  },
  ratingText: {
    color: "#111827",
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    marginLeft: 6,
  },
  price: {
    color: "#111827",
    fontSize: 24,
    fontFamily: "Inter_700Bold",
    marginBottom: 8,
  },
  perHour: {
    color: "#6B7280",
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
});
