import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function ModalScreen() {
  const [rating, setRating] = useState('5');
  const [review, setReview] = useState('');

  const  handleSubmit = () => {
    // Mock submission
    Alert.alert('Success', 'Your review has been submitted!', [
        { text: 'OK', onPress: () => router.back() }
    ]);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }} className="bg-white dark:bg-black">
        <StatusBar style="light" />
        <Text className="text-2xl font-bold text-black dark:text-white mb-6">Write a Review</Text>
        
        <View className="w-full mb-4">
          <Text className="text-black dark:text-white mb-2 font-semibold">Rating (1-5)</Text>
          <TextInput
              keyboardType="numeric"
              maxLength={1}
              className="w-full bg-gray-100 dark:bg-gray-800 p-4 rounded-xl text-black dark:text-white text-lg"
              value={rating}
              onChangeText={setRating}
          />
        </View>

        <View className="w-full mb-6">
          <Text className="text-black dark:text-white mb-2 font-semibold">Review</Text>
          <TextInput
              multiline
              numberOfLines={4}
              className="w-full bg-gray-100 dark:bg-gray-800 p-4 rounded-xl text-black dark:text-white text-base h-32 text-start"
              placeholder="Share your experience..."
              placeholderTextColor="#9CA3AF"
              value={review}
              onChangeText={setReview}
              textAlignVertical="top"
          />
        </View>

        <TouchableOpacity 
          className="w-full bg-blue-600 p-4 rounded-xl items-center active:opacity-90"
          onPress={handleSubmit}
        >
          <Text className="text-white font-bold text-lg">Submit Review</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
