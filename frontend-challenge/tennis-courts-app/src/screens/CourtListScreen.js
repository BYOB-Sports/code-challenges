import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { useCourts } from '../context/CourtsContext';
import CourtCard from '../components/CourtCard';

export default function CourtListScreen({ navigation }) {
  const { courts } = useCourts();
  const [search, setSearch] = useState('');

  const filteredCourts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return courts;

    return courts.filter((court) => {
      const haystack = `${court.name} ${court.city}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [courts, search]);

  const renderItem = ({ item }) => (
    <CourtCard
      court={item}
      onPress={() =>
        navigation.navigate('CourtDetail', {
          courtId: item.id,
          name: item.name,
        })
      }
    />
  );

  return (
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
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No courts found</Text>
              <Text style={styles.emptyText}>
                Try a different name or city.
              </Text>
            </View>
          }
        />
      </View>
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
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
  },
  subheading: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
    marginBottom: 12,
  },
  searchContainer: {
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
    paddingTop: 4,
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
});
