import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import { TennisCourt } from "@/types/court";
import { getCourtMetadata } from "@/utils/court";
import { useRouter } from "expo-router";
import { TouchableOpacity } from "react-native";

type CourtCardProps = {
  court: TennisCourt;
};

export function CourtCard({ court }: CourtCardProps) {
  const { name, location, numberOfCourts, surfaceType } = court;
  const router = useRouter();

  const color = useThemeColor({ light: "#222", dark: "#eee" }, "text");
  const bgColor = useThemeColor({ light: "#ccc", dark: "#333" }, "text");

  const { distanceFromUser, averageRating } = getCourtMetadata(court);

  return (
    <TouchableOpacity
      onPress={() => {
        router.push({
          pathname: "/court/[courtId]",
          params: { courtId: court.id },
        });
      }}
    >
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
    </TouchableOpacity>
  );
}
