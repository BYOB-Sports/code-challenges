import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import type { Review as ReviewType } from "@/types/review";

export const Review = ({ review }: { review: ReviewType }) => {
  const color = useThemeColor({ light: "#222", dark: "#eee" }, "text");
  const bgColor = useThemeColor({ light: "#ccc", dark: "#333" }, "text");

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
        style={{ fontSize: 16, fontWeight: "bold", marginBottom: 4, color }}
      >
        {review.rating} ⭐ - {review.userId}
      </ThemedText>
      <ThemedText style={{ fontStyle: review.comment ? "normal" : "italic" }}>
        {review.comment ?? "No comment."}
      </ThemedText>
    </ThemedView>
  );
};
