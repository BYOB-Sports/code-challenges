import React from "react";
import {
  Image,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  ViewStyle,
} from "react-native";

interface CourtImageCarouselProps {
  images: ImageSourcePropType[];
  style?: ViewStyle;
}

export const CourtImageCarousel: React.FC<CourtImageCarouselProps> = ({
  images,
  style,
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={[styles.imageCarousel, style]}
      contentContainerStyle={styles.imageCarouselContent}
    >
      {images.map((src, index) => (
        <Image key={index} source={src} style={styles.image} />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  imageCarousel: {
    height: 250,
    marginBottom: 25,
  },
  imageCarouselContent: {
    paddingHorizontal: 18,
  },
  image: {
    width: 320,
    height: "100%",
    borderRadius: 20,
    marginRight: 14,
    backgroundColor: "#eee",
  },
});
