import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, commonStyles, typography } from '../styles/commonStyles';

const CourtCard = memo(({ court, onPress }) => {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push('★');
      } else if (i === fullStars && hasHalfStar) {
        stars.push('☆');
      } else {
        stars.push('☆');
      }
    }
    return stars.join('');
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.header}>
        <View style={styles.nameContainer}>
          <Text style={styles.name} numberOfLines={2}>
            {court.name}
          </Text>
        </View>
        <View style={styles.ratingContainer}>
          <View style={styles.ratingBadge}>
            <Text style={styles.rating}>{court.rating.toFixed(1)}</Text>
          </View>
          <Text style={styles.stars}>{renderStars(court.rating)}</Text>
        </View>
      </View>
      <View style={styles.locationContainer}>
        <Text style={styles.locationIcon}>📍</Text>
        <Text style={styles.location} numberOfLines={1}>
          {court.location}
        </Text>
      </View>
      <View style={styles.footer}>
        <View style={styles.reviewInfo}>
          <Text style={styles.reviewIcon}>💬</Text>
          <Text style={styles.reviewCount}>
            {court.reviews.length} review{court.reviews.length !== 1 ? 's' : ''}
          </Text>
        </View>
        <View style={styles.amenities}>
          {court.amenities.slice(0, 2).map((amenity, index) => (
            <View key={index} style={[styles.amenityBadge, index > 0 && { marginLeft: spacing.xs }]}>
              <Text style={styles.amenity}>{amenity}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    ...commonStyles.card,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  nameContainer: {
    flex: 1,
    marginRight: spacing.md,
  },
  name: {
    ...typography.h3,
    color: colors.text,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  ratingContainer: {
    alignItems: 'flex-end',
  },
  ratingBadge: {
    backgroundColor: colors.primary + '15',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 8,
    marginBottom: spacing.xs,
  },
  rating: {
    ...typography.body,
    fontWeight: '700',
    color: colors.primary,
    fontSize: 18,
  },
  stars: {
    fontSize: 14,
    color: colors.star,
    letterSpacing: 2,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  locationIcon: {
    fontSize: 16,
    marginRight: spacing.xs,
  },
  location: {
    ...commonStyles.textSecondary,
    fontSize: 15,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  reviewInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reviewIcon: {
    fontSize: 14,
    marginRight: spacing.xs,
  },
  reviewCount: {
    ...commonStyles.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  amenities: {
    flexDirection: 'row',
  },
  amenityBadge: {
    backgroundColor: colors.primaryLight + '25',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs / 2,
    borderRadius: 12,
  },
  amenity: {
    fontSize: 11,
    color: colors.primary,
    fontWeight: '600',
  },
});

export default CourtCard;

