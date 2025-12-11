import { CourtType, getCourtImageFromPath } from "@/utils/courtImages";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface CourtCardProps {
  court: CourtType;
  onPress: () => void;
}

export const CourtCard: React.FC<CourtCardProps> = ({ court, onPress }) => {
  const envLabel = court.is_indoor ? "Indoor" : "Outdoor";
  const locationLabel = court.address || "London, UK";

  const imageSource = getCourtImageFromPath(
    court.main_image_url || court.images?.[0]
  );

  return (
    <TouchableOpacity activeOpacity={0.9} style={styles.card} onPress={onPress}>
      <View style={styles.textCol}>
        <Text numberOfLines={1} style={styles.title}>
          {court.name}
        </Text>

        <View style={styles.row}>
          <Feather name="map-pin" size={13} color="#6B7280" />
          <Text numberOfLines={1} style={styles.metaText}>
            {locationLabel}
          </Text>
        </View>

        <View style={styles.row}>
          <Feather name="grid" size={13} color="#6B7280" />
          <Text style={styles.metaText}>{court.surface_type}</Text>

          <Feather
            name="sun"
            size={13}
            color="#6B7280"
            style={{ marginLeft: 12 }}
          />
          <Text style={styles.metaText}>{envLabel}</Text>
        </View>

        <Text style={styles.price}>
          ${court.price_hourly_peak.toFixed(2)}
          <Text style={styles.priceUnit}>/hr</Text>
        </Text>
      </View>

      <View style={styles.imageWrapper}>
        <Image source={imageSource} style={styles.image} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 26,
    paddingHorizontal: 20,
    paddingVertical: 18,
    marginBottom: 16,
    minHeight: 120,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  textCol: {
    flex: 1,
    paddingRight: 14,
    justifyContent: "space-between",
  },
  title: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 18,
    color: "#111827",
    marginBottom: 6,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  metaText: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: "#6B7280",
    marginLeft: 4,
  },
  price: {
    marginTop: 10,
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
    color: "#111827",
  },
  priceUnit: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: "#6B7280",
  },
  imageWrapper: {
    width: 130,
    height: 100,
    borderRadius: 24,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
