import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useCourts } from '../context/CourtsContext';
import RatingStars from '../components/RatingStars';

export default function CourtDetailScreen({ route }) {
  const { courtId } = route.params;
  const { courts, addReview } = useCourts();

  const court = useMemo(
    () => courts.find((c) => c.id === courtId),
    [courts, courtId]
  );

  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');

  if (!court) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={[styles.container, styles.center]}>
          <Text style={styles.errorText}>Court not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      Alert.alert('Add a review', 'Please write a few words about this court.');
      return;
    }

    addReview(court.id, { rating, text: trimmed });
    setText('');
    setRating(5);
    Alert.alert('Thank you!', 'Your review has been added.');
  };

  const renderRatingSelector = () => (
    <View style={styles.ratingRow}>
      {[1, 2, 3, 4, 5].map((value) => (
        <TouchableOpacity
          key={value}
          style={[
            styles.ratingChip,
            rating === value && styles.ratingChipActive,
          ]}
          onPress={() => setRating(value)}
        >
          <Text
            style={[
              styles.ratingChipText,
              rating === value && styles.ratingChipTextActive,
            ]}
          >
            {value}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerCard}>
          <Text style={styles.name}>{court.name}</Text>
          <Text style={styles.city}>{court.city}</Text>

          <View style={styles.metaRow}>
            <RatingStars rating={court.rating} size={18} />
            <Text style={styles.reviewCount}>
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
          {renderRatingSelector()}

          <Text style={styles.inputLabel}>Your review</Text>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Share what you liked, court conditions, lighting, etc."
            multiline
            style={styles.textArea}
          />

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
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
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f4f5f7',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
  },
  headerCard: {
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
  name: {
    fontSize: 20,
    fontWeight: '700',
  },
  city: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  metaRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reviewCount: {
    fontSize: 12,
    color: '#777',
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
  ratingRow: {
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
