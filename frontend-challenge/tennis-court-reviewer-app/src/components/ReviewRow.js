import React from 'react';
import { View, Text, StyleSheet } from 'react-native';


export default function ReviewRow({ review }) {
return (
<View style={styles.reviewRow}>
<View style={{ flexDirection: 'row', alignItems: 'center' }}>
<Text style={styles.reviewRating}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</Text>
<Text style={styles.reviewDate}>{new Date(review.createdAt).toLocaleDateString()}</Text>
</View>
<Text style={styles.reviewText}>{review.text}</Text>
</View>
);
}


const styles = StyleSheet.create({
reviewRow: { backgroundColor: '#fff', padding: 12, borderRadius: 10, marginVertical: 8 },
reviewRating: { fontWeight: '700', marginRight: 8 },
reviewDate: { color: '#9ca3af', marginLeft: 8 },
reviewText: { marginTop: 8, color: '#374151' }
});