import { Image } from "expo-image";
import { StyleSheet } from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { Review } from "@/components/Review";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useCourts } from "@/hooks/useCourts";
import { getCourtMetadata } from "@/utils/court";
import { useLocalSearchParams } from "expo-router";

export default function CourtScreen() {
  const { courtId } = useLocalSearchParams<{ courtId: string }>();
  const { data: courts } = useCourts();
  const court = courts?.find((c) => c.id === courtId);
  const { id, name, reviews, numberOfCourts, surfaceType } = court!;

  const { distanceFromUser, averageRating } = getCourtMetadata(court!);

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/tennis.jpg")}
          style={styles.tennisLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">
          {court ? court.name : `Court ${id}`}
        </ThemedText>
      </ThemedView>
      <ThemedView>
        <ThemedText type="subtitle" style={{ margin: 18 }}>
          {distanceFromUser} away
        </ThemedText>

        <ThemedText style={{ marginTop: 12 }}>
          {numberOfCourts} {numberOfCourts === 1 ? "court" : "courts"}
        </ThemedText>
        <ThemedText>{surfaceType} surface</ThemedText>
      </ThemedView>

      <ThemedView>
        <ThemedText type="subtitle" style={{ marginVertical: 18 }}>
          {averageRating} ⭐ ({court!.reviews.length}{" "}
          {reviews.length === 1 ? "review" : "reviews"})
        </ThemedText>
      </ThemedView>
      {reviews.length ? (
        reviews.map((review) => <Review key={review.id} review={review} />)
      ) : (
        <ThemedText>No reviews yet.</ThemedText>
      )}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  tennisLogo: {
    height: "100%",
    width: "100%",
    bottom: 0,
    left: 0,
    position: "absolute",
  },
  loadingContainer: {
    alignItems: "center",
    gap: 8,
    marginTop: 16,
    fontSize: 36,
  },
});
