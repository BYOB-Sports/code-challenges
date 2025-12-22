import { Image } from "expo-image";
import { StyleSheet } from "react-native";

import { CourtCard } from "@/components/CourtCard";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { TennisSpinner } from "@/components/Spinner";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useCourts } from "@/hooks/useCourts";

export default function HomeScreen() {
  const { loading, error, data: courts } = useCourts();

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
        <ThemedText type="title">Welcome!</ThemedText>
      </ThemedView>
      {loading ? (
        <ThemedView style={styles.loadingContainer}>
          <ThemedText>Loading courts...</ThemedText>
          <TennisSpinner />
        </ThemedView>
      ) : error ? (
        <ThemedText>Error loading courts: {error.message}</ThemedText>
      ) : (
        <ThemedView>
          <ThemedText>
            We have {courts?.length ?? 0} tennis courts available.
          </ThemedText>
          {courts?.map((court) => (
            <CourtCard key={court.id} court={court} />
          ))}
        </ThemedView>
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
