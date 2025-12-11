import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

type Review = {
  id: string;
  author: string;
  rating: number;
  text: string;
  createdAt: string;
};

type Court = {
  id: string;
  name: string;
  city: string;
  surface: string;
  rating: number;
  reviewCount: number;
  reviews: Review[];
};

const baseCourts = [
  { name: 'Riverside Tennis Center', city: 'Austin, TX', surface: 'Hard' },
  { name: 'Lakeside Racquet Club', city: 'Dallas, TX', surface: 'Clay' },
  { name: 'Cedar Park Courts', city: 'Houston, TX', surface: 'Hard' },
  { name: 'Summit View Tennis', city: 'Denver, CO', surface: 'Hard' },
  { name: 'Bayfront Tennis Park', city: 'San Francisco, CA', surface: 'Hard' },
  { name: 'Palm Grove Courts', city: 'Miami, FL', surface: 'Clay' },
  { name: 'Maple Leaf Tennis', city: 'Seattle, WA', surface: 'Hard' },
  { name: 'Brookside Courts', city: 'Chicago, IL', surface: 'Hard' },
  { name: 'Central Racquet Club', city: 'New York, NY', surface: 'Hard' },
  { name: 'Desert Springs Tennis', city: 'Phoenix, AZ', surface: 'Hard' },
];

let idCounter = 1;

function buildCourts(): Court[] {
  const courts: Court[] = [];

  for (let i = 0; i < baseCourts.length; i++) {
    const base = baseCourts[i];

    for (let j = 1; j <= 6; j++) {
      const ratingRaw = 3 + (i % 3) + (j % 2) * 0.3; // 3.0–5.3
      const rating = Math.min(5, Math.round(ratingRaw * 10) / 10);

      const court: Court = {
        id: idCounter.toString(),
        name: j === 1 ? base.name : `${base.name} Court ${j}`,
        city: base.city,
        surface: base.surface,
        rating,
        reviewCount: 1,
        reviews: [
          {
            id: `r-${idCounter}-1`,
            author: 'Local Player',
            rating,
            text: 'Nice courts, easy to book and well maintained.',
            createdAt: '2025-01-01T10:00:00.000Z',
          },
        ],
      };

      courts.push(court);
      idCounter += 1;
    }
  }

  return courts;
}

function RatingStars({ rating, size = 14 }: { rating: number; size?: number }) {
  const MAX = 5;
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;
  const stars: string[] = [];

  for (let i = 0; i < MAX; i++) {
    if (i < full) stars.push('★');
    else if (i === full && hasHalf) stars.push('☆');
    else stars.push('☆');
  }

  return (
    <View style={styles.starsRow}>
      <Text style={[styles.starsText, { fontSize: size }]}>{stars.join('')}</Text>
      <Text style={[styles.starsRatingText, { fontSize: size - 2 }]}>
        {rating.toFixed(1)}
      </Text>
    </View>
  );
}

function CourtCard({
  court,
  onPress,
}: {
  court: Court;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardName} numberOfLines={1}>
          {court.name}
        </Text>
        <View style={styles.surfaceBadge}>
          <Text style={styles.surfaceBadgeText}>{court.surface}</Text>
        </View>
      </View>
      <Text style={styles.cardCity}>{court.city}</Text>
      <View style={styles.cardFooterRow}>
        <RatingStars rating={court.rating} />
        <Text style={styles.cardReviewCount}>
          {court.reviewCount} review{court.reviewCount !== 1 ? 's' : ''}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

export default function Index() {
  const [courts, setCourts] = useState<Court[]>(() => buildCourts());
  const [search, setSearch] = useState('');
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  const filteredCourts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return courts;
    return courts.filter((court) => {
      const haystack = `${court.name} ${court.city}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [courts, search]);

  const handleAddReview = () => {
    const text = reviewText.trim();
    if (!text || !selectedCourt) {
      Alert.alert('Add a review', 'Please write a short review first.');
      return;
    }

    const newReview: Review = {
      id: `r-${selectedCourt.id}-${Date.now()}`,
      author: 'You',
      rating: reviewRating,
      text,
      createdAt: new Date().toISOString(),
    };

    setCourts((prev) =>
      prev.map((court) => {
        if (court.id !== selectedCourt.id) return court;
        const reviews = [newReview, ...court.reviews];
        const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
        return {
          ...court,
          reviews,
          reviewCount: reviews.length,
          rating: Math.round(avg * 10) / 10,
        };
      })
    );

    setSelectedCourt((prev) => {
      if (!prev) return prev;
      const reviews = [newReview, ...prev.reviews];
      const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
      return {
        ...prev,
        reviews,
        reviewCount: reviews.length,
        rating: Math.round(avg * 10) / 10,
      };
    });

    setReviewText('');
    setReviewRating(5);
    Alert.alert('Thank you!', 'Your review has been added.');
  };

  const renderListPage = () => (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.heading}>Find a court to play</Text>
        <Text style={styles.subheading}>
          Browse nearby courts, check ratings, and leave your own review.
        </Text>

        <View style={styles.searchContainer}>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search by court or city"
            style={styles.searchInput}
            returnKeyType="search"
          />
        </View>

        <FlatList
          data={filteredCourts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CourtCard court={item} onPress={() => setSelectedCourt(item)} />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No courts found</Text>
              <Text style={styles.emptyText}>Try a different name or city.</Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );

  
  const renderDetailPage = (court: Court) => (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.detailScrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.detailHeader}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setSelectedCourt(null)}
          >
            <Text style={styles.backButtonText}>‹ Back to courts</Text>
          </TouchableOpacity>

          <Text style={styles.detailName}>{court.name}</Text>
          <Text style={styles.detailCity}>{court.city}</Text>

          <View style={styles.detailMetaRow}>
            <RatingStars rating={court.rating} size={18} />
            <Text style={styles.cardReviewCount}>
              {court.reviewCount} review{court.reviewCount !== 1 ? 's' : ''}
            </Text>
          </View>

          <View style={styles.tagsRow}>
            <View style={styles.tag}>
              <Text style={styles.tagLabel}>Surface</Text>
              <Text style={styles.tagValue}>{court.surface}</Text>
            </View>
            <View style={styles.tag}>
              <Text style={styles.tagLabel}>Availability</Text>
              <Text style={styles.tagValue}>Walk-in & reservations</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Leave a review</Text>
          <Text style={styles.sectionSubtitle}>
            How was your experience playing here?
          </Text>

          <Text style={styles.inputLabel}>Your rating</Text>
          <View style={styles.ratingChipsRow}>
            {[1, 2, 3, 4, 5].map((value) => (
              <TouchableOpacity
                key={value}
                style={[
                  styles.ratingChip,
                  reviewRating === value && styles.ratingChipActive,
                ]}
                onPress={() => setReviewRating(value)}
              >
                <Text
                  style={[
                    styles.ratingChipText,
                    reviewRating === value && styles.ratingChipTextActive,
                  ]}
                >
                  {value}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.inputLabel}>Your review</Text>
          <TextInput
            value={reviewText}
            onChangeText={setReviewText}
            placeholder="Share what you liked, court conditions, lighting, etc."
            multiline
            style={styles.textArea}
          />

          <TouchableOpacity style={styles.submitButton} onPress={handleAddReview}>
            <Text style={styles.submitButtonText}>Submit review</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent reviews</Text>

          {court.reviews.map((review) => (
            <View key={review.id} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <Text style={styles.reviewAuthor}>{review.author}</Text>
                <RatingStars rating={review.rating} size={13} />
              </View>
              <Text style={styles.reviewText}>{review.text}</Text>
            </View>
          ))}

          {court.reviews.length === 0 && (
            <Text style={styles.noReviewsText}>
              No reviews yet. Be the first!
            </Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );

  if (!selectedCourt) return renderListPage();
  return renderDetailPage(selectedCourt);
}


const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f4f5f7',
  },
  container: {
    flex: 1,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 16,
    marginHorizontal: 16,
  },
  subheading: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
    marginBottom: 12,
    marginHorizontal: 16,
  },
  searchContainer: {
    marginHorizontal: 16,
    marginBottom: 10,
  },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  emptyState: {
    marginTop: 40,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  emptyText: {
    fontSize: 13,
    color: '#777',
  },
  card: {
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#fff',
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardName: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  surfaceBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#e3f2fd',
  },
  surfaceBadgeText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1565c0',
  },
  cardCity: {
    marginTop: 4,
    fontSize: 13,
    color: '#555',
  },
  cardFooterRow: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardReviewCount: {
    fontSize: 12,
    color: '#777',
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starsText: {
    letterSpacing: 1,
  },
  starsRatingText: {
    marginLeft: 4,
    color: '#555',
  },
  detailScrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  detailHeader: {
    marginTop: 12,
    marginBottom: 16,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#fff',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
  },
  backButton: {
    marginBottom: 12,
  },
  backButtonText: {
    fontSize: 13,
    color: '#0f766e',
  },
  detailName: {
    fontSize: 20,
    fontWeight: '700',
  },
  detailCity: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  detailMetaRow: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tagsRow: {
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tag: {
    flex: 1,
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#f1f5f9',
    marginRight: 8,
  },
  tagLabel: {
    fontSize: 11,
    color: '#64748b',
    marginBottom: 4,
  },
  tagValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0f172a',
  },
  section: {
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 10,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 6,
    marginBottom: 4,
    color: '#374151',
  },
  ratingChipsRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  ratingChip: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#d1d5db',
    marginRight: 6,
  },
  ratingChipActive: {
    backgroundColor: '#0f766e',
    borderColor: '#0f766e',
  },
  ratingChipText: {
    fontSize: 13,
    color: '#374151',
  },
  ratingChipTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  textArea: {
    minHeight: 90,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    textAlignVertical: 'top',
    marginBottom: 10,
  },
  submitButton: {
    marginTop: 4,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: '#0f766e',
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  reviewCard: {
    marginTop: 10,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  reviewAuthor: {
    fontSize: 13,
    fontWeight: '600',
  },
  reviewText: {
    fontSize: 13,
    color: '#374151',
  },
  noReviewsText: {
    marginTop: 6,
    fontSize: 13,
    color: '#6b7280',
  },
});