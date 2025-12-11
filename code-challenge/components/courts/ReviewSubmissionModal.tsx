import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

interface ReviewModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSubmit: (rating: number, reviewText: string) => void;
}

const LIME = "#D8F75A";

export const ReviewSubmissionModal: React.FC<ReviewModalProps> = ({
  isVisible,
  onClose,
  onSubmit,
}) => {
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");

  const handleSubmit = () => {
    if (!reviewText.trim()) return;
    onSubmit(rating || 5, reviewText.trim());
    setRating(0);
    setReviewText("");
    onClose();
  };

  const stars = [1, 2, 3, 4, 5];
  const canSubmit = reviewText.trim().length > 0;

  return (
    <Modal
      animationType="fade"
      transparent
      visible={isVisible}
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.backdrop}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={styles.kav}
          >
            <View style={styles.card}>
              <View style={styles.headerRow}>
                <Text style={styles.title}>Write a review</Text>
                <TouchableOpacity onPress={onClose} hitSlop={10}>
                  <Feather name="x" size={20} color="#9CA3AF" />
                </TouchableOpacity>
              </View>

              <Text style={styles.subtitle}>
                Share your experience to help other players choose the right
                court.
              </Text>

              <View style={styles.ratingRow}>
                <Text style={styles.label}>Your rating</Text>
                <View style={styles.starsRow}>
                  {stars.map((star) => (
                    <TouchableOpacity
                      key={star}
                      onPress={() => setRating(star)}
                      activeOpacity={0.8}
                    >
                      <Feather
                        name="star"
                        size={28}
                        color={star <= rating ? "#FBBF24" : "#E5E7EB"}
                        style={styles.starIcon}
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.inputWrapper}>
                <Text style={styles.label}>Your review</Text>
                <View style={styles.inputCard}>
                  <TextInput
                    style={styles.input}
                    value={reviewText}
                    onChangeText={setReviewText}
                    placeholder="Tell us about the surface, lighting, and overall vibe..."
                    placeholderTextColor="#9CA3AF"
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                    returnKeyType="done"
                    onSubmitEditing={Keyboard.dismiss}
                  />
                </View>
              </View>

              <View style={styles.buttonsRow}>
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={onClose}
                  activeOpacity={0.85}
                >
                  <Text style={styles.secondaryText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.primaryButton,
                    !canSubmit && styles.primaryButtonDisabled,
                  ]}
                  onPress={handleSubmit}
                  disabled={!canSubmit}
                  activeOpacity={0.9}
                >
                  <Text style={styles.primaryText}>Submit review</Text>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(15,23,42,0.55)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 18,
  },
  kav: {
    width: "100%",
  },
  card: {
    width: "100%",
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 18,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  title: {
    fontSize: 18,
    color: "#111827",
    fontFamily: "Inter_600SemiBold",
  },
  subtitle: {
    fontSize: 13,
    color: "#6B7280",
    marginBottom: 14,
    fontFamily: "Inter_400Regular",
  },
  ratingRow: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    color: "#4B5563",
    marginBottom: 6,
    fontFamily: "Inter_500Medium",
  },
  starsRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  starIcon: {
    marginRight: 4,
  },
  inputWrapper: {
    marginBottom: 18,
  },
  inputCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  input: {
    minHeight: 90,
    fontSize: 14,
    color: "#111827",
    fontFamily: "Inter_400Regular",
  },
  buttonsRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 10,
  },
  secondaryButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: "#F3F4F6",
  },
  secondaryText: {
    fontSize: 13,
    color: "#4B5563",
    fontFamily: "Inter_500Medium",
  },
  primaryButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: LIME,
  },
  primaryButtonDisabled: {
    opacity: 0.4,
  },
  primaryText: {
    fontSize: 13,
    color: "#111827",
    fontFamily: "Inter_600SemiBold",
  },
});
