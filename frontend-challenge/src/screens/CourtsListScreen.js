import React, { useState, useMemo, useCallback, useRef } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { courtsData } from '../data/mockData';
import SearchBar from '../components/SearchBar';
import CourtCard from '../components/CourtCard';
import { colors, spacing, commonStyles } from '../styles/commonStyles';


const HEADER_DIMENSIONS = {
  // Element heights
  TITLE_MAX: 32,
  TITLE_MIN: 24,
  SUBTITLE: 20,
  SEARCH_BAR: 56,
  
  // Spacing
  TOP_PADDING: 12,
  BOTTOM_PADDING: 12,
  TITLE_SUBTITLE_GAP: 4,
  TITLE_SEARCH_GAP: 12,
  TITLE_BOTTOM_PADDING: 8, // Final state only
};

// Calculate header heights
const calculateHeaderHeights = () => {
  const {
    TOP_PADDING,
    BOTTOM_PADDING,
    TITLE_MAX,
    TITLE_MIN,
    TITLE_SUBTITLE_GAP,
    SUBTITLE,
    TITLE_SEARCH_GAP,
    TITLE_BOTTOM_PADDING,
    SEARCH_BAR,
  } = HEADER_DIMENSIONS;

  const max = TOP_PADDING + TITLE_MAX + TITLE_SUBTITLE_GAP + SUBTITLE + TITLE_SEARCH_GAP + SEARCH_BAR + BOTTOM_PADDING;
  const min = TOP_PADDING + TITLE_MIN + TITLE_BOTTOM_PADDING + TITLE_SEARCH_GAP + SEARCH_BAR;
  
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

const CourtsListScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const scrollY = useRef(new Animated.Value(0)).current;

  // Filter courts based on search query
  const filteredCourts = useMemo(() => {
    if (!searchQuery.trim()) return courtsData;
    
    const query = searchQuery.toLowerCase();
    return courtsData.filter(
      (court) =>
        court.name.toLowerCase().includes(query) ||
        court.location.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  // Event handlers
  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  const handleCourtPress = useCallback((court) => {
    navigation.navigate('CourtDetail', { court });
  }, [navigation]);

  // List rendering
  const renderCourt = useCallback(({ item }) => (
    <CourtCard court={item} onPress={() => handleCourtPress(item)} />
  ), [handleCourtPress]);

  const keyExtractor = useCallback((item) => item.id, []);

  // Scroll handler
  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { useNativeDriver: false }
  );


  const { SCROLL_DISTANCE } = HEADER_HEIGHTS;
  const { TITLE_SUBTITLE_GAP, TITLE_BOTTOM_PADDING, TITLE_SEARCH_GAP, TITLE_MAX, TITLE_MIN, SUBTITLE } = HEADER_DIMENSIONS;

  // Header container
  const headerHeight = createInterpolation(
    scrollY,
    [0, SCROLL_DISTANCE],
    [HEADER_HEIGHTS.MAX, HEADER_HEIGHTS.MIN]
  );

  // Title animations
  const titleAnimations = {
    fontSize: createInterpolation(scrollY, [0, SCROLL_DISTANCE], [32, 20]),
    lineHeight: createInterpolation(scrollY, [0, SCROLL_DISTANCE], [32, 24]),
    marginBottom: createInterpolation(scrollY, [0, SCROLL_DISTANCE], [TITLE_SUBTITLE_GAP, 0]),
    paddingBottom: createInterpolation(scrollY, [0, SCROLL_DISTANCE], [0, TITLE_BOTTOM_PADDING]),
  };

  // Subtitle animations (fade out at 50% scroll)
  const subtitleAnimations = {
    opacity: createInterpolation(scrollY, [0, SCROLL_DISTANCE * 0.5], [1, 0]),
    translateY: createInterpolation(scrollY, [0, SCROLL_DISTANCE * 0.5], [0, -10]),
  };

  // Header content height (shrinks as subtitle disappears)
  const headerContentHeight = createInterpolation(
    scrollY,
    [0, SCROLL_DISTANCE * 0.5, SCROLL_DISTANCE],
    [
      TITLE_MAX + TITLE_SUBTITLE_GAP + SUBTITLE,
      TITLE_MAX + TITLE_SUBTITLE_GAP,
      TITLE_MIN + TITLE_BOTTOM_PADDING,
    ]
  );

  // Search bar position (moves up as subtitle disappears)
  const searchBarMarginTop = createInterpolation(
    scrollY,
    [0, SCROLL_DISTANCE * 0.5, SCROLL_DISTANCE],
    [TITLE_SEARCH_GAP, TITLE_SEARCH_GAP / 2, 0]
  );

  const renderEmptyState = () => (
    <View style={commonStyles.emptyState}>
      <Text style={commonStyles.emptyStateText}>
        No courts found matching "{searchQuery}"
      </Text>
      <Text style={[commonStyles.emptyStateText, { marginTop: spacing.sm }]}>
        Try adjusting your search
      </Text>
    </View>
  );

  return (
    <View style={commonStyles.container}>
      {/* Header Banner */}
      <SafeAreaView edges={['top']} style={styles.topSafeArea}>
        <Animated.View style={[styles.banner, { height: headerHeight }]}>
          {/* Title & Subtitle */}
          <Animated.View style={[styles.headerContent, { height: headerContentHeight }]}>
            <Animated.Text
              style={[
                styles.bannerTitle,
                {
                  fontSize: titleAnimations.fontSize,
                  lineHeight: titleAnimations.lineHeight,
                  marginBottom: titleAnimations.marginBottom,
                  paddingBottom: titleAnimations.paddingBottom,
                },
              ]}
              numberOfLines={1}
            >
              Tennis Courts
            </Animated.Text>
            <Animated.Text
              style={[
                styles.bannerSubtitle,
                {
                  opacity: subtitleAnimations.opacity,
                  transform: [{ translateY: subtitleAnimations.translateY }],
                },
              ]}
            >
              Find your perfect court
            </Animated.Text>
          </Animated.View>

          {/* Search Bar */}
          <Animated.View style={[styles.searchBarWrapper, { marginTop: searchBarMarginTop }]}>
            <SearchBar onSearch={handleSearch} />
          </Animated.View>
        </Animated.View>
      </SafeAreaView>

      {/* Court List */}
      <View style={styles.content}>
        <Animated.FlatList
          data={filteredCourts}
          renderItem={renderCourt}
          keyExtractor={keyExtractor}
          contentContainerStyle={
            filteredCourts.length === 0 ? styles.emptyContainer : styles.listContainer
          }
          ListEmptyComponent={renderEmptyState}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={true}
          maxToRenderPerBatch={10}
          updateCellsBatchingPeriod={50}
          initialNumToRender={10}
          windowSize={10}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  topSafeArea: {
    backgroundColor: colors.primary,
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
  },
  headerContent: {
    justifyContent: 'flex-start',
    overflow: 'hidden',
  },
  bannerTitle: {
    color: colors.textLight,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  bannerSubtitle: {
    color: colors.textLight,
    fontSize: 16,
    fontWeight: '500',
  },
  searchBarWrapper: {
    flexShrink: 0,
    height: HEADER_DIMENSIONS.SEARCH_BAR,
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    padding: spacing.md,
    marginTop: -spacing.md,
  },
  listContainer: {
    paddingBottom: spacing.md,
  },
  emptyContainer: {
    flex: 1,
  },
});

export default CourtsListScreen;
