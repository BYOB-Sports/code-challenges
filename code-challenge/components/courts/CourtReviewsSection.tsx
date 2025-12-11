import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Review {
  id: number;
  user: string;
  rating: number;
  text: string;
}

interface CourtReviewsSectionProps {
  reviews: Review[];
  onPressWriteReview: () => void;
}

const LIME = "#D8F75A";

const getInitials = (name: string) => {
  const parts = name.trim().split(" ");
  if (!parts.length) return "?";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (
    parts[0].charAt(0).toUpperCase() +
    parts[parts.length - 1].charAt(0).toUpperCase()
  );
};

export const CourtReviewsSection: React.FC<CourtReviewsSectionProps> = ({
  reviews,
  onPressWriteReview,
}) => {
  const count = reviews.length;
  const averageRating =
    count === 0 ? 0 : reviews.reduce((sum, r) => sum + r.rating, 0) / count;

  return (
    <View>
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <Text style={styles.title}>Reviews</Text>

          <View style={styles.ratingChip}>
            <Feather name="star" size={14} color="#FBBF24" />
            <Text style={styles.ratingChipText}>
              {count === 0
                ? "No rating yet"
                : `${averageRating.toFixed(1)} • ${count} review${
                    count > 1 ? "s" : ""
                  }`}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.writeButton}
          onPress={onPressWriteReview}
          activeOpacity={0.85}
        >
          <Feather name="edit-3" size={16} color="#111827" />
          <Text style={styles.writeButtonText}>Write review</Text>
        </TouchableOpacity>
      </View>

      {reviews.map((review) => (
        <View key={review.id} style={styles.card}>
          <View style={styles.cardTopRow}>
            <View style={styles.userBlock}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {getInitials(review.user)}
                </Text>
              </View>

              <View>
                <Text style={styles.userName}>{review.user}</Text>
                <View style={styles.userMetaRow}>
                  <Feather name="star" size={13} color="#FBBF24" />
                  <Text style={styles.userRatingText}>
                    {review.rating.toFixed(1)}
                  </Text>
                  <View style={styles.dot} />
                  <Text style={styles.labelText}>Booked court</Text>
                </View>
              </View>
            </View>

            <Feather name="more-horizontal" size={18} color="#9CA3AF" />
          </View>

          <View style={styles.textRow}>
            <Feather
              name="message-circle"
              size={14}
              color="#9CA3AF"
              style={{ marginRight: 6 }}
            />
            <Text style={styles.reviewText}>{review.text}</Text>
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: "column",
  },
  title: {
    color: "#111827",
    fontSize: 18,
    fontFamily: "Inter_600SemiBold",
  },
  ratingChip: {
    marginTop: 6,
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "#F3F4F6",
  },
  ratingChipText: {
    marginLeft: 6,
    color: "#4B5563",
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  writeButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: LIME,
  },
  writeButtonText: {
    marginLeft: 6,
    color: "#111827",
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 18,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  userBlock: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#111827",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  avatarText: {
    color: "#F9FAFB",
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  userName: {
    color: "#111827",
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  userMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  userRatingText: {
    marginLeft: 4,
    color: "#111827",
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: "#D1D5DB",
    marginHorizontal: 6,
  },
  labelText: {
    color: "#9CA3AF",
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  textRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 4,
  },
  reviewText: {
    flex: 1,
    color: "#4B5563",
    fontSize: 14,
    lineHeight: 21,
    fontFamily: "Inter_400Regular",
  },
});
