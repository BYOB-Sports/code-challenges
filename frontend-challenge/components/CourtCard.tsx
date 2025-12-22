import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import { TennisCourt } from "@/types/court";
import {
  distanceInMetersBetweenGeohashes,
  getHumanReadableDistance,
  TIME_SQUARE_GEOHASH,
} from "@/utils/location";
// import { Image } from "expo-image";
// import { StyleSheet, View } from "react-native";

type CourtCardProps = {
  court: TennisCourt;
};

export function CourtCard({ court }: CourtCardProps) {
  const { name, location, numberOfCourts, surfaceType } = court;
  const color = useThemeColor({ light: "#222", dark: "#eee" }, "text");
  const bgColor = useThemeColor({ light: "#ccc", dark: "#333" }, "text");
  const distanceFromUser = getHumanReadableDistance(
    distanceInMetersBetweenGeohashes(location.geohash, TIME_SQUARE_GEOHASH)
  );
  const averageRating =
    court.reviews.length > 0
      ? (
          court.reviews.reduce((sum, review) => sum + review.rating, 0) /
          court.reviews.length
        ).toFixed(1)
      : "N/A";

  return (
    <ThemedView
      style={{
        padding: 12,
        // borderBottomWidth: 1,
        borderRadius: 12,
        backgroundColor: bgColor,
        marginBottom: 8,
      }}
    >
      <ThemedText
        style={{ fontSize: 20, fontWeight: "bold", marginBottom: 4, color }}
      >
        {name}
      </ThemedText>
      <ThemedText>{distanceFromUser} away</ThemedText>
      <ThemedText>
        {averageRating} ⭐ ({court.reviews.length}{" "}
        {court.reviews.length === 1 ? "review" : "reviews"})
      </ThemedText>

      <ThemedText style={{ marginTop: 12 }}>
        {numberOfCourts} {numberOfCourts === 1 ? "court" : "courts"}
      </ThemedText>
      <ThemedText>Surface: {surfaceType}</ThemedText>
    </ThemedView>
  );
}
