import { AvailabilitySlot } from "@/utils/courtAvailability";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface CourtAvailabilitySectionProps {
  slots: AvailabilitySlot[];
  onPressViewAll?: () => void;
}

const LIME = "#D8F75A";

export const CourtAvailabilitySection: React.FC<
  CourtAvailabilitySectionProps
> = ({ slots, onPressViewAll }) => {
  const hasSlots = slots.length > 0;

  return (
    <View>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.sectionTitle}>Next slots</Text>
          <Text style={styles.sectionSubtitle}>Within the next 48 hours</Text>
        </View>

        <TouchableOpacity
          style={styles.chipButton}
          activeOpacity={0.9}
          onPress={onPressViewAll || (() => console.log("View full schedule"))}
        >
          <Feather name="calendar" size={14} color="#111827" />
          <Text style={styles.chipText}>Full schedule</Text>
        </TouchableOpacity>
      </View>

      {hasSlots ? (
        <View style={styles.availabilityGrid}>
          {slots.map((slot, idx) => (
            <View
              key={`${slot.date}-${idx}`}
              style={[styles.slotCard, idx === 0 && styles.slotCardHighlight]}
            >
              <Text style={styles.slotDate}>{slot.date}</Text>
              <Text style={styles.slotTime}>{slot.display}</Text>
            </View>
          ))}
        </View>
      ) : (
        <View style={styles.emptyCard}>
          <Feather name="clock" size={16} color="#6B7280" />
          <Text style={styles.emptyText}>
            No available slots in the next 48 hours.
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    color: "#111827",
    fontSize: 18,
    fontFamily: "Inter_600SemiBold",
  },
  sectionSubtitle: {
    color: "#6B7280",
    fontSize: 12,
    marginTop: 2,
    fontFamily: "Inter_400Regular",
  },
  chipButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: LIME,
  },
  chipText: {
    marginLeft: 6,
    fontSize: 12,
    color: "#111827",
    fontFamily: "Inter_500Medium",
  },

  availabilityGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  slotCard: {
    flexBasis: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  slotCardHighlight: {
    borderColor: LIME,
    backgroundColor: "#F7FEE7",
  },
  slotDate: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 4,
    fontFamily: "Inter_500Medium",
  },
  slotTime: {
    fontSize: 15,
    color: "#111827",
    fontFamily: "Inter_600SemiBold",
  },

  emptyCard: {
    marginTop: 4,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
  },
  emptyText: {
    marginLeft: 8,
    fontSize: 13,
    color: "#6B7280",
    fontFamily: "Inter_400Regular",
  },
});
