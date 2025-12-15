import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, commonStyles } from '../styles/commonStyles';

const ReviewItem = memo(({ review }) => {
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(i < rating ? '★' : '☆');
    }
    return stars.join('');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.authorInfo}>
          <View style={styles.authorRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {review.author.charAt(0).toUpperCase()}
              </Text>
            </View>
            <Text style={styles.author}>{review.author}</Text>
          </View>
          <Text style={styles.stars}>{renderStars(review.rating)}</Text>
        </View>
        <Text style={styles.date}>{formatDate(review.date)}</Text>
      </View>
      <Text style={styles.comment}>{review.comment}</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  authorInfo: {
    flex: 1,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  avatarText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 14,
  },
  author: {
    ...commonStyles.text,
    fontWeight: '700',
    fontSize: 15,
  },
  stars: {
    fontSize: 16,
    color: colors.star,
    letterSpacing: 1,
    marginTop: spacing.xs / 2,
  },
  date: {
    ...commonStyles.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
  comment: {
    ...commonStyles.text,
    lineHeight: 22,
    fontSize: 15,
    color: colors.text,
  },
});

export default ReviewItem;

