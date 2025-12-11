import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const MAX_STARS = 5;

export default function RatingStars({ rating, size = 14 }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;

  const stars = [];
  for (let i = 0; i < MAX_STARS; i++) {
    if (i < fullStars) {
      stars.push('★');
    } else if (i === fullStars && hasHalf) {
      stars.push('☆');
    } else {
      stars.push('☆');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.stars, { fontSize: size }]}>{stars.join('')}</Text>
      <Text style={[styles.ratingText, { fontSize: size - 2 }]}>
        {rating.toFixed(1)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stars: {
    letterSpacing: 1,
  },
  ratingText: {
    marginLeft: 4,
    color: '#555',
  },
});
