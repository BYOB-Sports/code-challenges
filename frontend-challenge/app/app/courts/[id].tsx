import React, { useMemo, useState } from "react";
import { View, Text, FlatList, Pressable, TextInput } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { courts } from "../data/courts";

export type Review = { id: string; text: string };
export type Court = {
  id: string;
  name: string;
  neighborhood: string;
  ratingAvg: number;
  reviews: Review[];
};

export default function CourtDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const court = useMemo(() => courts.find((c) => c.id === id), [id]);

  const [reviewText, setReviewText] = useState("");
  const [reviews, setReviews] = useState<Review[]>(court?.reviews ?? []);
  if (!court) {
    return (
      <View style={{ flex: 1, paddingTop: 60, paddingHorizontal: 16 }}>
        <Text>Court not found.</Text>
      </View>
    );
  }
  const handleSubmit = () => {
    const text = reviewText.trim();
    if (!text) return;

    const newReview: Review = {
      id: String(Date.now()),
      text,
    };

    setReviews((prev) => [newReview, ...prev]);
    setReviewText("");
  };
  return (
    <View
      style={{
        backgroundColor: "#c1b6b6ff",
        flex: 1,
        paddingTop: 60,
        paddingBottom: 60,
        paddingHorizontal: 16,
      }}
    >
      <Text style={{ textAlign: "center", fontSize: 22, marginBottom: 6 }}>
        {court.name}
      </Text>
      <Text style={{ textAlign: "center", marginBottom: 16, color: "#555" }}>
        {court.neighborhood} • Avg {court.ratingAvg}/5
      </Text>

      <Text style={{ textAlign: "center", fontSize: 16, marginBottom: 8 }}>
        Reviews
      </Text>

      <FlatList
        data={reviews}
        keyExtractor={(r) => r.id}
        ListEmptyComponent={
          <Text style={{ color: "#666" }}>No reviews yet.</Text>
        }
        style={{ marginBottom: 16 }}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: "white",
              padding: 12,
              borderWidth: 3,
              borderColor: "#1b5fe6ff",
              borderRadius: 10,
              marginBottom: 15,
            }}
          >
            <Text>{item.text}</Text>
          </View>
        )}
      />

      <TextInput
        placeholder="Leave a review..."
        value={reviewText}
        placeholderTextColor={"gray"}
        onChangeText={setReviewText}
        style={{
          borderWidth: 1,
          borderColor: "#090909ff",
          padding: 12,
          borderRadius: 10,
          marginBottom: 12,
        }}
      />

      <Pressable
        onPress={handleSubmit}
        style={{
          padding: 14,
          backgroundColor: "black",
          borderRadius: 10,
          opacity: reviewText.trim() ? 1 : 0.6,
        }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          Submit Review
        </Text>
      </Pressable>
    </View>
  );
}
