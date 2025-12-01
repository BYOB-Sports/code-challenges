import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, FlatList, StyleSheet } from 'react-native';
import CourtCard from '../components/CourtCard';

import SAMPLE_COURTS from '../data/courts';

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState('');
  
  const [courts] = useState(SAMPLE_COURTS);

  const filtered = courts.filter(c => {
    const q = query.trim().toLowerCase();
    if (!q) return true;

    
    const name = (c.name || '').toLowerCase();
    const location = (c.location || '').toLowerCase();

    return name.includes(q) || location.includes(q);
  });

  function openDetail(court) {
    navigation.navigate('Detail', { court });
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tennis Courts Reviewer</Text>
        <Text style={styles.headerSubtitle}>Find and review local tennis courts</Text>
      </View>

      <View style={styles.searchRow}>
        <TextInput
          placeholder="Search by name or city"
          value={query}
          onChangeText={setQuery}
          style={styles.searchInput}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CourtCard court={item} onPress={openDetail} />}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7fb' },
  header: { padding: 16, paddingTop: 24 },
  headerTitle: { fontSize: 26, fontWeight: '700', marginBottom: 4, color:'#003619' },
  headerSubtitle: { color: '#6b7280' },
  searchRow: { paddingHorizontal: 16, marginBottom: 8 },
  searchInput: { backgroundColor: '#fff', padding: 12, borderRadius: 10, elevation: 1 }
});
