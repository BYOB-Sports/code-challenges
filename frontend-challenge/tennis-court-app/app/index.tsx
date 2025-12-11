import { useState } from 'react';
import { View, FlatList, TextInput, Text, SafeAreaView, Platform, StatusBar as RNStatusBar } from 'react-native';
import { Stack } from 'expo-router';
import CourtCard from '../components/CourtCard';
import { COURTS, Court } from '../constants/courts';

export default function CourtListScreen() {
  const [search, setSearch] = useState('');
  const [filteredCourts, setFilteredCourts] = useState<Court[]>(COURTS);

  const handleSearch = (text: string) => {
    setSearch(text);
    if (text) {
      const lower = text.toLowerCase();
      const filtered = COURTS.filter(
        (c) =>
          c.name.toLowerCase().includes(lower) ||
          c.location.toLowerCase().includes(lower)
      );
      setFilteredCourts(filtered);
    } else {
      setFilteredCourts(COURTS);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-black pt-2">
      <Stack.Screen options={{ headerShown: false }} />
      <View
        className="px-4 pb-2 bg-white dark:bg-black"
        style={{
            paddingTop: Platform.OS === "android" ? RNStatusBar.currentHeight : 0
        }}
        >
        <Text className="text-3xl font-bold text-black dark:text-white mb-4 mt-2">Find a Court</Text>
        <TextInput
          className="bg-gray-100 dark:bg-gray-800 text-black dark:text-white px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700"
          placeholder="Search courts..."
          placeholderTextColor="#9CA3AF"
          value={search}
          onChangeText={handleSearch}
        />
      </View>

      <FlatList
        data={filteredCourts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CourtCard court={item} />}
        contentContainerStyle={{ padding: 16 }}
        className="flex-1"
        initialNumToRender={10}
        windowSize={5}
        ListEmptyComponent={
            <View className="flex-1 items-center justify-center mt-20">
                <Text className="text-gray-500 dark:text-gray-400 text-lg">No courts found</Text>
            </View>
        }
      />
    </SafeAreaView>
  );
}
