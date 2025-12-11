import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import RatingStars from './RatingStars';

export default function CourtCard({ court, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.headerRow}>
        <Text style={styles.name} numberOfLines={1}>
          {court.name}
        </Text>
        <View style={styles.surfaceBadge}>
          <Text style={styles.surfaceText}>{court.surface}</Text>
        </View>
      </View>
      <Text style={styles.city}>{court.city}</Text>
      <View style={styles.footerRow}>
        <RatingStars rating={court.rating} />
        <Text style={styles.reviewCount}>
          {court.reviewCount} review{court.reviewCount !== 1 ? 's' : ''}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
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
  surfaceText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1565c0',
  },
  city: {
    marginTop: 4,
    fontSize: 13,
    color: '#555',
  },
  footerRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reviewCount: {
    fontSize: 12,
    color: '#777',
  },
});
