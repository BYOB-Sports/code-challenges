import { View, Text, Image, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, Stack, Link } from 'expo-router';
import { COURTS } from '../../constants/courts';

export default function CourtDetailScreen() {
  const { id } = useLocalSearchParams();
  const court = COURTS.find((c) => c.id === id);

  if (!court) {
    return (
      <View className="flex-1 items-center justify-center bg-white dark:bg-black">
        <Text className="text-black dark:text-white">Court not found</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-white dark:bg-black">
      <Stack.Screen options={{ title: court.name, headerBackTitle: 'Back' }} />
      
      <Image source={{ uri: court.image }} className="w-full h-64" />
      
      <View className="p-4 space-y-4">
        <View className="flex-row justify-between items-start">
            <View className="flex-1">
                <Text className="text-2xl font-bold text-black dark:text-white mb-1">{court.name}</Text>
                <Text className="text-gray-500 dark:text-gray-400 text-base">{court.location}</Text>
            </View>
            <View className="bg-green-100 dark:bg-green-900 px-3 py-1 rounded-lg">
                <Text className="text-green-800 dark:text-green-100 font-bold text-lg">{court.rating} ★</Text>
            </View>
        </View>

        <View className="flex-row space-x-4">
            <View className="bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-lg">
                <Text className="text-xs text-gray-500 dark:text-gray-400 uppercase font-bold">Surface</Text>
                <Text className="text-black dark:text-white font-semibold">{court.surface}</Text>
            </View>
            <View className="bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-lg">
                <Text className="text-xs text-gray-500 dark:text-gray-400 uppercase font-bold">Price</Text>
                <Text className="text-black dark:text-white font-semibold">${court.price}/hr</Text>
            </View>
        </View>

        <Text className="text-gray-700 dark:text-gray-300 leading-6 text-base">
            {court.description}
        </Text>

        <View className="mt-6 border-t border-gray-100 dark:border-gray-800 pt-6">
            <Text className="text-xl font-bold text-black dark:text-white mb-4">Reviews ({court.reviewCount})</Text>
            {/* Mock Reviews List */}
            {[1, 2, 3].map((i) => (
                <View key={i} className="mb-4 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <View className="flex-row justify-between mb-1">
                        <Text className="font-semibold text-black dark:text-white">User {i}</Text>
                        <Text className="text-yellow-500">★★★★★</Text>
                    </View>
                    <Text className="text-gray-600 dark:text-gray-400">Great court! Highly recommended.</Text>
                </View>
            ))}
        </View>

        <Link href="/modal" asChild>
            <TouchableOpacity className="bg-blue-600 p-4 rounded-xl items-center mt-4 mb-8 active:opacity-90">
                <Text className="text-white font-bold text-lg">Write a Review</Text>
            </TouchableOpacity>
        </Link>
      </View>
    </ScrollView>
  );
}
