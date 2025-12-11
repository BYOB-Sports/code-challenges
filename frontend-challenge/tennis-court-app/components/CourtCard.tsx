import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { Court } from '../constants/courts';

type Props = {
  court: Court;
};

export default function CourtCard({ court }: Props) {
  return (
    <Link href={`/courts/${court.id}`} asChild>
      <TouchableOpacity className="bg-white dark:bg-gray-800 rounded-xl shadow-md mb-4 overflow-hidden active:opacity-90">
        <Image source={{ uri: court.image }} className="w-full h-48" />
        <View className="p-4">
          <View className="flex-row justify-between items-start">
            <View>
                <Text className="text-lg font-bold text-black dark:text-white">{court.name}</Text>
                <Text className="text-gray-500 dark:text-gray-400">{court.location}</Text>
            </View>
            <View className="bg-green-100 dark:bg-green-900 px-2 py-1 rounded">
                <Text className="text-green-800 dark:text-green-100 font-bold">{court.rating} ★</Text>
            </View>
          </View>
          <View className="flex-row justify-between mt-2">
            <Text className="text-gray-600 dark:text-gray-300 capitalize">{court.surface} Court</Text>
            <Text className="text-black dark:text-white font-semibold">${court.price}/hr</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Link>
  );
}
