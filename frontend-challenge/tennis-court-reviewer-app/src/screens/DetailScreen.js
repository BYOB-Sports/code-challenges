import React, { useState, useEffect } from 'react';
import { SafeAreaView, ScrollView, Image, View, Text, TouchableOpacity, Modal, TextInput, KeyboardAvoidingView, Platform, Alert, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ReviewRow from '../components/ReviewRow';

const reviewsKeyForCourt = (courtId) => `reviews:court:${courtId}`;


export default function DetailScreen({ route }) {
const { court } = route.params;
const [reviews, setReviews] = useState([]);
const [modalVisible, setModalVisible] = useState(false);
const [rating, setRating] = useState(5);
const [text, setText] = useState('');

useEffect(() => { loadReviews(); }, []);


async function loadReviews() {
try {
const raw = await AsyncStorage.getItem(reviewsKeyForCourt(court.id));
if (raw) setReviews(JSON.parse(raw));
} catch (e) { console.warn('Failed to load reviews', e); }
}

async function saveReviews(next) {
try {
await AsyncStorage.setItem(reviewsKeyForCourt(court.id), JSON.stringify(next));
setReviews(next);
} catch (e) { console.warn('Failed to save reviews', e); }
}

function openReviewModal() {
setRating(5);
setText('');
setModalVisible(true);
}

async function submitReview() {
if (!text.trim()) { Alert.alert('Please write a short review.'); return; }
const newReview = { id: Date.now().toString(), rating: Number(rating), text: text.trim(), createdAt: Date.now() };
const next = [newReview, ...reviews];
await saveReviews(next);
setModalVisible(false);
}

const avgRating = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : '—';

return (
<SafeAreaView style={styles.container}>
<ScrollView contentContainerStyle={{ paddingBottom: 60 }}>
<Image source={{ uri: court.image }} style={styles.detailImage} />
<View style={styles.detailContent}>
<Text style={styles.detailTitle}>{court.name}</Text>
<Text style={styles.detailAddress}>{court.location}</Text>
<Text style={styles.detailAddress}>Number of courts: {court.courts}</Text>
<Text style={styles.detailAddress}>Surface Type: {court.surface}</Text>
<Text style={styles.detailAddress}>Indoor Court?: {court.isIndoor}</Text>
<Text style={styles.detailAddress}>Per Hour Price: ${court.pricePerHour}</Text>


<View style={styles.metaRow}>
<Text style={styles.metaLabel}>Average rating</Text>
<Text style={styles.metaValue}>{avgRating}</Text>
</View>


<TouchableOpacity style={styles.primaryButton} onPress={openReviewModal}>
<Text style={styles.primaryButtonText}>Leave a review</Text>
</TouchableOpacity>


<View style={styles.sectionHeader}>
<Text style={styles.sectionTitle}>Reviews</Text>
<Text style={styles.sectionCount}>{reviews.length}</Text>
</View>


{reviews.length === 0 && (
<View style={styles.emptyState}>
<Text style={styles.emptyText}>No reviews yet. Be the first!</Text>
</View>
)}


{reviews.map(r => <ReviewRow key={r.id} review={r} />)}
</View>
</ScrollView>


<Modal visible={modalVisible} animationType="slide" transparent={true}>
<KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modalOverlay}>
<View style={styles.modalCard}>
<Text style={styles.modalTitle}>Leave a review for {court.name}</Text>


<View style={styles.rowBetween}>
<Text style={{ fontWeight: '600', color:"#003619" }}>Rating</Text>
<View style={{ flexDirection: 'row' }}>
{[1,2,3,4,5].map(n => (
<TouchableOpacity key={n} onPress={() => setRating(n)} style={{ padding: 6 }}>
<Text style={{ fontSize: 20, color:"#04eb70ff" }}>{n <= rating ? '★' : '☆'}</Text>
</TouchableOpacity>
))}
</View>
</View>


<TextInput
placeholder="Share your experience visiting this tennis court..."
value={text}
onChangeText={setText}
style={styles.textArea}
multiline
/>


<View style={styles.modalButtonsRow}>
<TouchableOpacity style={[styles.secondaryButton, { marginRight: 10 }]} onPress={() => setModalVisible(false)}>
<Text style={styles.secondaryButtonText}>Cancel</Text>
</TouchableOpacity>
<TouchableOpacity style={styles.primaryButton} onPress={submitReview}>
<Text style={styles.primaryButtonText}>Submit Review</Text>
</TouchableOpacity>
</View>
</View>
</KeyboardAvoidingView>
</Modal>
</SafeAreaView>
);
}

const styles = StyleSheet.create({
container: { flex: 1, backgroundColor: '#f6f7fb' },
detailImage: { width: '100%', height: 220 },
detailContent: { padding: 16 },
detailTitle: { fontSize: 22, fontWeight: '800', color:'#003619'},
detailAddress: { color: '#6b7280', marginTop: 6 },
metaRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12, alignItems: 'center' },
metaLabel: { color: '#003619' },
metaValue: { fontWeight: '700', fontSize: 16 },
primaryButton: { backgroundColor: '#003619', paddingVertical: 12, borderRadius: 10,flex: 1, alignItems: 'center'},
primaryButtonText: { color: '#fff', fontWeight: '700' },
secondaryButton: { backgroundColor: '#eef2ff', paddingVertical: 12, borderRadius: 10, flex: 1, alignItems: 'center' },
secondaryButtonText: { color: '#003619', fontWeight: '700' },
sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 18, marginBottom: 8 },
sectionTitle: { fontSize: 18, fontWeight: '700', color:"#003619"},
sectionCount: { color: '#6b7280' },
emptyState: { padding: 14, backgroundColor: '#fff', borderRadius: 10 },
emptyText: { color: '#6b7280' },
modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.35)' },
modalCard: { backgroundColor: '#fff', padding: 16, borderTopLeftRadius: 12, borderTopRightRadius: 12 },
modalTitle: { fontSize: 18, fontWeight: '800', marginBottom: 12, color:"#003619"},
textArea: { backgroundColor: '#f3f4f6', padding: 10, borderRadius: 8, marginTop: 8, minHeight: 80, textAlignVertical: 'top' },
modalButtonsRow: { flexDirection: 'row', marginTop: 12 },
rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }
});