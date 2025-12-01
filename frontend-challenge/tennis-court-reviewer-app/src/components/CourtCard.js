import React from 'react';
import { TouchableOpacity, View, Text, Image, StyleSheet } from 'react-native';


export default function CourtCard({ court, onPress }) {
return (
<TouchableOpacity style={styles.card} onPress={() => onPress(court)}>
<Image source={{ uri: court.image }} style={styles.cardImage} />
<View style={styles.cardContent}>
<Text style={styles.cardTitle}>{court.name}</Text>
<Text style={styles.cardSubtitle}>{court.location}</Text>
</View>
</TouchableOpacity>
);
}


const styles = StyleSheet.create({
card: { flexDirection: 'row', backgroundColor: '#f2f575', marginHorizontal: 16, marginVertical: 8, borderRadius: 12, overflow: 'hidden', elevation: 2 },
cardImage: { width: 110, height: 90 },
cardContent: { flex: 1, padding: 10, justifyContent: 'center' },
cardTitle: { fontSize: 16, fontWeight: '700', color: '#003619' },
cardSubtitle: { color: '#6b7280', marginTop: 4 }
});