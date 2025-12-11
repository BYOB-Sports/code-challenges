import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface Amenity {
  name: string;
  icon?: string;
}

interface CourtAmenitiesProps {
  amenities: Amenity[];
}

const LIME = "#D8F75A";

export const CourtAmenities: React.FC<CourtAmenitiesProps> = ({
  amenities,
}) => {
  return (
    <View>
      {/* Section Header */}
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Amenities</Text>
        <Text style={styles.sectionSubtitle}>Included features</Text>
      </View>

      {/* Chips */}
      <View style={styles.amenitiesBox}>
        {amenities.slice(0, 6).map((a, idx) => (
          <View
            key={idx}
            style={[
              styles.amenityChip,
              idx === 0 && styles.highlightChip, // subtle highlight for first item
            ]}
          >
            <Feather
              name={(a.icon as any) || "check-circle"}
              size={16}
              color="#111827"
            />
            <Text style={styles.amenityChipText}>{a.name}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    marginBottom: 6,
  },
  sectionTitle: {
    fontSize: 18,
    color: "#111827",
    fontFamily: "Inter_600SemiBold",
  },
  sectionSubtitle: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
    fontFamily: "Inter_400Regular",
  },

  amenitiesBox: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 10,
    marginBottom: 16,
  },

  amenityChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
  },

  highlightChip: {
    backgroundColor: "#F7FEE7",
    borderColor: LIME,
  },

  amenityChipText: {
    marginLeft: 8,
    fontSize: 14,
    color: "#111827",
    fontFamily: "Inter_500Medium",
  },
});
