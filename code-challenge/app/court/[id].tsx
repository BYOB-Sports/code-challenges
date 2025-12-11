import { CourtAmenities } from "@/components/courts/CourtAmenities";
import { CourtAvailabilitySection } from "@/components/courts/CourtAvailabilitySection";
import { CourtBottomBar } from "@/components/courts/CourtBottomBar";
import { CourtHeaderBlock } from "@/components/courts/CourtHeaderBlock";
import { CourtImageCarousel } from "@/components/courts/CourtImageCarousel";
import { CourtReviewsSection } from "@/components/courts/CourtReviewsSection";
import { ReviewSubmissionModal } from "@/components/courts/ReviewSubmissionModal";
import { COURTS } from "@/data/courts";
import { formatAvailability } from "@/utils/courtAvailability";
import { CourtType, getCourtAllImages } from "@/utils/courtImages";
import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const INITIAL_MOCK_REVIEWS = [
  {
    id: 1,
    user: "Alice M.",
    rating: 5,
    text: "Absolutely loved the surface! Very well maintained and great availability in the morning.",
  },
  {
    id: 2,
    user: "Bob F.",
    rating: 4,
    text: "Good court overall, but the price is a bit high during peak hours. Lighting was excellent.",
  },
];

type ContentPaddingProps = {
  children: React.ReactNode;
};

function ContentPadding({ children }: ContentPaddingProps) {
  return <View style={styles.contentPadding}>{children}</View>;
}

export default function CourtDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [modalVisible, setModalVisible] = useState(false);
  const [submittedReviews, setSubmittedReviews] =
    useState(INITIAL_MOCK_REVIEWS);

  const numericId = Array.isArray(id) ? Number(id[0]) : Number(id);
  const court: CourtType | undefined = COURTS.find(
    (c) => c.court_id === numericId
  );

  if (!court) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFoundText}>Court not found.</Text>
      </View>
    );
  }

  const availableSlots = formatAvailability(court.availability);
  const images = getCourtAllImages(court);

  const handleWriteReview = () => {
    setModalVisible(true);
  };

  const handleSubmitReview = (rating: number, reviewText: string) => {
    const newReview = {
      id: submittedReviews.length + 1,
      user: "You",
      rating,
      text: reviewText,
    };
    setSubmittedReviews([newReview, ...submittedReviews]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ReviewSubmissionModal
        isVisible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSubmit={handleSubmitReview}
      />

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push("/(home)/court")}
      >
        <Feather name="chevron-left" size={22} color="#111827" />
      </TouchableOpacity>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <CourtImageCarousel images={images} />

        <ContentPadding>
          <CourtHeaderBlock court={court} />

          <View style={styles.divider} />
          <Text style={styles.sectionTitle}>About the court</Text>
          <Text style={styles.bodyText}>{court.description}</Text>
        </ContentPadding>

        <ContentPadding>
          <CourtAmenities amenities={court.full_amenities || []} />
        </ContentPadding>

        <ContentPadding>
          <CourtAvailabilitySection slots={availableSlots} />
        </ContentPadding>

        <ContentPadding>
          <View style={styles.divider} />
          <CourtReviewsSection
            reviews={submittedReviews}
            onPressWriteReview={handleWriteReview}
          />
        </ContentPadding>
      </ScrollView>

      <CourtBottomBar
        priceHourlyPeak={court.price_hourly_peak}
        onPressBook={() => alert("Booking flow started (Mock action).")}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9F6",
  },
  scrollContent: {
    paddingBottom: 110,
  },
  contentPadding: {
    paddingHorizontal: 18,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F8F9F6",
  },
  notFoundText: {
    color: "#6B7280",
    fontSize: 16,
    fontFamily: "Inter_500Medium",
  },
  backButton: {
    position: "absolute",
    top: Platform.OS === "ios" ? 50 : 30,
    left: 18,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 5,
    elevation: 5,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 12,
  },
  sectionTitle: {
    color: "#111827",
    fontSize: 18,
    fontFamily: "Inter_600SemiBold",
    marginTop: 4,
    marginBottom: 8,
  },
  bodyText: {
    color: "#4B5563",
    fontSize: 14,
    lineHeight: 22,
    fontFamily: "Inter_400Regular",
    marginBottom: 8,
  },
});
