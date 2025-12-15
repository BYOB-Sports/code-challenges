import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { colors, spacing, commonStyles } from '../styles/commonStyles';

const ReviewForm = ({ onSubmit }) => {
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState({});

  const handleStarPress = (starRating) => {
    setRating(starRating);
    if (errors.rating) {
      setErrors({ ...errors, rating: null });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!author.trim()) {
      newErrors.author = 'Please enter your name';
    }
    if (rating === 0) {
      newErrors.rating = 'Please select a rating';
    }
    if (!comment.trim()) {
      newErrors.comment = 'Please enter a comment';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      const newReview = {
        id: `review-${Date.now()}`,
        author: author.trim(),
        rating,
        comment: comment.trim(),
        date: new Date().toISOString().split('T')[0],
      };
      onSubmit(newReview);
      // Reset form
      setAuthor('');
      setRating(0);
      setComment('');
      setErrors({});
      // Show success feedback
      Alert.alert('Success', 'Your review has been submitted!', [{ text: 'OK' }]);
    }
  };

  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <TouchableOpacity
          key={i}
          onPress={() => handleStarPress(i)}
          style={styles.starButton}
        >
          <Text style={[styles.star, i <= rating && styles.starFilled]}>
            {i <= rating ? '★' : '☆'}
          </Text>
        </TouchableOpacity>
      );
    }
    return stars;
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.form}>
        <View style={styles.titleContainer}>
          <Text style={styles.titleIcon}>✍️</Text>
          <Text style={styles.title}>Write a Review</Text>
        </View>
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Your Name</Text>
          <TextInput
            style={[commonStyles.input, errors.author && styles.inputError]}
            placeholder="Enter your name"
            placeholderTextColor={colors.textSecondary}
            value={author}
            onChangeText={(text) => {
              setAuthor(text);
              if (errors.author) {
                setErrors({ ...errors, author: null });
              }
            }}
          />
          {errors.author && <Text style={styles.errorText}>{errors.author}</Text>}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Rating</Text>
          <View style={styles.starsContainer}>
            {renderStars().map((star, index) => (
              <View key={star.key || index} style={index > 0 && { marginLeft: spacing.sm }}>
                {star}
              </View>
            ))}
          </View>
          {errors.rating && <Text style={styles.errorText}>{errors.rating}</Text>}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Comment</Text>
          <TextInput
            style={[
              commonStyles.input,
              styles.textArea,
              errors.comment && styles.inputError,
            ]}
            placeholder="Share your experience..."
            placeholderTextColor={colors.textSecondary}
            value={comment}
            onChangeText={(text) => {
              setComment(text);
              if (errors.comment) {
                setErrors({ ...errors, comment: null });
              }
            }}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
          {errors.comment && <Text style={styles.errorText}>{errors.comment}</Text>}
        </View>

        <TouchableOpacity
          style={[commonStyles.button, styles.submitButton]}
          onPress={handleSubmit}
          activeOpacity={0.8}
        >
          <Text style={commonStyles.buttonText}>Submit Review</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  form: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 20,
    marginTop: spacing.md,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  titleIcon: {
    fontSize: 24,
    marginRight: spacing.sm,
  },
  title: {
    ...commonStyles.subtitle,
    fontSize: 22,
    fontWeight: '700',
  },
  inputGroup: {
    marginBottom: spacing.md,
  },
  label: {
    ...commonStyles.text,
    fontWeight: '700',
    marginBottom: spacing.sm,
    fontSize: 15,
    color: colors.text,
  },
  textArea: {
    minHeight: 100,
    paddingTop: spacing.sm,
  },
  starsContainer: {
    flexDirection: 'row',
    marginTop: spacing.xs,
    alignItems: 'center',
  },
  starButton: {
    padding: spacing.xs,
    borderRadius: 20,
  },
  star: {
    fontSize: 36,
    color: colors.starEmpty,
  },
  starFilled: {
    color: colors.star,
  },
  submitButton: {
    marginTop: spacing.sm,
  },
  inputError: {
    borderColor: colors.error,
  },
  errorText: {
    color: colors.error,
    fontSize: 12,
    marginTop: spacing.xs / 2,
  },
});

export default ReviewForm;

