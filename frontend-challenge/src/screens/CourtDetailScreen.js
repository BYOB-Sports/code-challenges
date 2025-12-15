import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ReviewItem from '../components/ReviewItem';
import ReviewForm from '../components/ReviewForm';
import { colors, spacing, commonStyles, typography } from '../styles/commonStyles';

const HEADER_DIMENSIONS = {
  // Element heights
  TITLE_MAX: 96,
  TITLE_MIN: 24,
  RATING_SECTION: 44,
  LOCATION_SECTION: 24,
  BACK_BUTTON_SPACE: 54,
  
  // Spacing
  TOP_PADDING: 20,
  BOTTOM_PADDING: 10,
  TITLE_RATING_GAP: 16,
  RATING_LOCATION_GAP: 12,
  TITLE_BOTTOM_PADDING: 8,
};

const calculateHeaderHeights = () => {
  const {
    TOP_PADDING,
    BOTTOM_PADDING,
    TITLE_MAX,
    TITLE_RATING_GAP,
    RATING_SECTION,
    RATING_LOCATION_GAP,
    LOCATION_SECTION,
    BACK_BUTTON_SPACE,
  } = HEADER_DIMENSIONS;

  const max = TOP_PADDING + BACK_BUTTON_SPACE + TITLE_MAX + TITLE_RATING_GAP + 
              RATING_SECTION + RATING_LOCATION_GAP + LOCATION_SECTION + BOTTOM_PADDING;
  const min = TOP_PADDING + BACK_BUTTON_SPACE;
  
  return {
    MAX: max,
    MIN: min,
    SCROLL_DISTANCE: max - min,
  };
};

const HEADER_HEIGHTS = calculateHeaderHeights();

const createInterpolation = (scrollY, inputRange, outputRange) => {
  return scrollY.interpolate({
    inputRange,
    outputRange,
    extrapolate: 'clamp',
  });
};

const CourtDetailScreen = ({ route, navigation }) => {
  const { court: initialCourt } = route.params;
  const [court, setCourt] = useState(initialCourt);
  const scrollY = useRef(new Animated.Value(0)).current;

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

  const handleReviewSubmit = (newReview) => {
    const updatedReviews = [newReview, ...court.reviews];
    const newRating =
      updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length;

    const updatedCourt = {
      ...court,
      reviews: updatedReviews,
      rating: Math.round(newRating * 10) / 10,
    };

    setCourt(updatedCourt);
  };

  // Header animations
  const { SCROLL_DISTANCE } = HEADER_HEIGHTS;
  const {
    TITLE_RATING_GAP,
    TITLE_BOTTOM_PADDING,
    TITLE_MAX,
    TITLE_MIN,
    RATING_SECTION,
    RATING_LOCATION_GAP,
    LOCATION_SECTION,
    BACK_BUTTON_SPACE,
  } = HEADER_DIMENSIONS;

  const headerHeight = createInterpolation(
    scrollY,
    [0, SCROLL_DISTANCE],
    [HEADER_HEIGHTS.MAX, HEADER_HEIGHTS.MIN]
  );

  const titleAnimations = {
    fontSize: createInterpolation(scrollY, [0, SCROLL_DISTANCE], [40, 22]),
    lineHeight: createInterpolation(scrollY, [0, SCROLL_DISTANCE], [48, 28]),
    marginBottom: createInterpolation(scrollY, [0, SCROLL_DISTANCE], [TITLE_RATING_GAP, 0]),
    paddingBottom: createInterpolation(scrollY, [0, SCROLL_DISTANCE], [0, TITLE_BOTTOM_PADDING]),
    paddingLeft: createInterpolation(scrollY, [0, SCROLL_DISTANCE], [0, 60]),
    marginTop: createInterpolation(scrollY, [0, SCROLL_DISTANCE], [0, -(BACK_BUTTON_SPACE - 10)]),
  };

  const ratingAnimations = {
    opacity: createInterpolation(scrollY, [0, SCROLL_DISTANCE * 0.5], [1, 0]),
    translateY: createInterpolation(scrollY, [0, SCROLL_DISTANCE * 0.5], [0, -10]),
  };

  const headerContentHeight = createInterpolation(
    scrollY,
    [0, SCROLL_DISTANCE * 0.5, SCROLL_DISTANCE],
    [
      TITLE_MAX + TITLE_RATING_GAP + RATING_SECTION + RATING_LOCATION_GAP + LOCATION_SECTION,
      TITLE_MAX + TITLE_RATING_GAP,
      TITLE_MIN + TITLE_BOTTOM_PADDING,
    ]
  );

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { useNativeDriver: false }
  );

  return (
    <View style={commonStyles.container}>
      {/* Header Banner */}
      <SafeAreaView edges={['top']} style={styles.topSafeArea}>
        <Animated.View style={[styles.banner, { height: headerHeight }]}>
          <TouchableOpacity
            style={styles.backButtonHeader}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <Text style={styles.backIconHeader}>←</Text>
          </TouchableOpacity>
          
          <Animated.View style={[styles.bannerContent, { height: headerContentHeight }]}>
            <Animated.Text
              style={[
                styles.bannerTitle,
                {
                  fontSize: titleAnimations.fontSize,
                  lineHeight: titleAnimations.lineHeight,
                  marginBottom: titleAnimations.marginBottom,
                  paddingBottom: titleAnimations.paddingBottom,
                  paddingLeft: titleAnimations.paddingLeft,
                  marginTop: titleAnimations.marginTop,
                },
              ]}
            >
              {court.name}
            </Animated.Text>
            
            <Animated.View
              style={[
                styles.ratingSection,
                {
                  opacity: ratingAnimations.opacity,
                  transform: [{ translateY: ratingAnimations.translateY }],
                },
              ]}
            >
              <View style={styles.ratingBadge}>
                <Text style={styles.rating}>{court.rating.toFixed(1)}</Text>
              </View>
              <Text style={[styles.stars, { marginLeft: spacing.sm }]}>
                {renderStars(court.rating)}
              </Text>
              <Text style={[styles.reviewCount, { marginLeft: spacing.sm }]}>
                ({court.reviews.length} review{court.reviews.length !== 1 ? 's' : ''})
              </Text>
            </Animated.View>
            
            <Animated.View
              style={[
                styles.locationSection,
                {
                  opacity: ratingAnimations.opacity,
                  transform: [{ translateY: ratingAnimations.translateY }],
                },
              ]}
            >
              <Text style={styles.locationIcon}>📍</Text>
              <Text style={styles.locationText}>{court.location}</Text>
            </Animated.View>
          </Animated.View>
        </Animated.View>
      </SafeAreaView>

      {/* Scrollable Content */}
      <Animated.ScrollView
        style={styles.scrollViewContent}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {/* Description Card */}
        <View style={styles.card}>
          <View style={[styles.section, styles.sectionLastInCard]}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>📝</Text>
              <Text style={styles.sectionTitle}>Description</Text>
            </View>
            <Text style={styles.description}>{court.description}</Text>
          </View>
        </View>

        {/* Amenities Card */}
        <View style={styles.card}>
          <View style={[styles.section, styles.sectionLastInCard]}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>✨</Text>
              <Text style={styles.sectionTitle}>Amenities</Text>
            </View>
            <View style={styles.amenitiesContainer}>
              {court.amenities.map((amenity, index) => (
                <View key={index} style={[styles.amenityBadge, { margin: spacing.xs }]}>
                  <Text style={styles.amenityText}>{amenity}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <ReviewForm onSubmit={handleReviewSubmit} />

        {/* Reviews Section */}
        <View style={[styles.section, styles.reviewsSection]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>💬</Text>
            <Text style={styles.sectionTitle}>
              Reviews ({court.reviews.length})
            </Text>
          </View>
          {court.reviews.length === 0 ? (
            <Text style={styles.emptyReviews}>No reviews available</Text>
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.reviewsCarousel}
              style={styles.reviewsCarouselContainer}
            >
              {court.reviews.map((review) => (
                <View key={review.id} style={styles.reviewCardWrapper}>
                  <View style={styles.reviewCardContainer}>
                    <ReviewItem review={review} />
                  </View>
                </View>
              ))}
            </ScrollView>
          )}
        </View>
      </Animated.ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  topSafeArea: {
    backgroundColor: colors.primary,
  },
  scrollViewContent: {
    flex: 1,
    backgroundColor: colors.background,
  },
  banner: {
    backgroundColor: colors.primary,
    paddingTop: HEADER_DIMENSIONS.TOP_PADDING,
    paddingBottom: HEADER_DIMENSIONS.BOTTOM_PADDING,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    overflow: 'hidden',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    position: 'relative',
  },
  bannerContent: {
    justifyContent: 'flex-start',
    marginTop: HEADER_DIMENSIONS.BACK_BUTTON_SPACE,
  },
  bannerTitle: {
    color: colors.textLight,
    fontWeight: '800',
    letterSpacing: -0.5,
    textAlign: 'left',
  },
  backButtonHeader: {
    position: 'absolute',
    top: HEADER_DIMENSIONS.TOP_PADDING,
    left: spacing.lg,
    zIndex: 100,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 8,
  },
  backIconHeader: {
    fontSize: 26,
    color: colors.textLight,
    fontWeight: '800',
  },
  ratingSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  ratingBadge: {
    backgroundColor: colors.textLight + '25',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 12,
  },
  rating: {
    ...typography.h2,
    color: colors.textLight,
    fontWeight: '800',
  },
  stars: {
    fontSize: 22,
    color: colors.star,
    letterSpacing: 2,
  },
  reviewCount: {
    color: colors.textLight,
    fontSize: 15,
    fontWeight: '600',
    opacity: 0.9,
  },
  locationSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: HEADER_DIMENSIONS.RATING_LOCATION_GAP,
  },
  locationIcon: {
    fontSize: 16,
    marginRight: spacing.xs,
  },
  locationText: {
    color: colors.textLight,
    fontSize: 15,
    fontWeight: '500',
    opacity: 0.95,
  },
  contentContainer: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
    paddingTop: spacing.lg,
    flexGrow: 0,
  },
  card: {
    ...commonStyles.card,
    marginBottom: spacing.md,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionLastInCard: {
    marginBottom: 0,
  },
  reviewsSection: {
    paddingTop: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionIcon: {
    fontSize: 20,
    marginRight: spacing.sm,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    fontWeight: '700',
  },
  description: {
    ...commonStyles.text,
    lineHeight: 24,
    fontSize: 15,
    color: colors.text,
  },
  amenitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacing.xs,
  },
  amenityBadge: {
    backgroundColor: colors.primaryLight + '25',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
  },
  amenityText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  emptyReviews: {
    ...commonStyles.textSecondary,
    textAlign: 'center',
    padding: spacing.lg,
    fontStyle: 'italic',
    fontSize: 15,
    color: colors.textSecondary,
  },
  reviewsCarouselContainer: {
    marginHorizontal: -spacing.md,
  },
  reviewsCarousel: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    alignItems: 'stretch',
  },
  reviewCardWrapper: {
    width: 320,
    marginRight: spacing.md,
  },
  reviewCardContainer: {
    flex: 1,
  },
});

export default CourtDetailScreen;
