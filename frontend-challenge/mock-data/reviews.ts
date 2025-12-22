import { Court } from "@/types/court";

const oneStarReviews = [
  "Terrible experience. The court was in poor condition and unclean.",
  "Not worth the money. Very disappointed with the facilities.",
  "The staff was rude and unhelpful. Will not be returning.",
];

const twoStarReviews = [
  "The court was okay, but the amenities were lacking.",
  "Could be better maintained. Had some issues during my visit.",
  "Not very impressed. The location was convenient, but that's about it.",
];

const threeStarReviews = [
  "The court was okay, but could use some improvements.",
  "Average experience. Nothing special, but not terrible either.",
  "Decent facilities, but the location is a bit inconvenient.",
];

const fourStarReviews = [
  "Great court with good facilities. Had a fun time playing here.",
  "Well-maintained and clean. Would recommend to others.",
  "Friendly staff and nice atmosphere. Will visit again.",
];

const fiveStarReviews = [
  "Amazing court! Well-maintained and great atmosphere.",
  "Had a fantastic time playing here. Highly recommend!",
  "The staff were friendly and the facilities top-notch.",
];

const comments = [
  oneStarReviews,
  twoStarReviews,
  threeStarReviews,
  fourStarReviews,
  fiveStarReviews,
];

const dateInPast100Days = () => {
  const today = new Date();
  const pastDate = new Date(
    today.getTime() - Math.floor(Math.random() * 100) * 24 * 60 * 60 * 1000
  );
  return pastDate;
};

export const createMockReview = (id: string, userId: string, court: Court) => {
  const rating = Math.floor(Math.random() * 5) + 1;
  const commentIndex = Math.floor(Math.random() * 4);
  const comment =
    commentIndex === 4 ? undefined : comments[rating - 1][commentIndex];

  return {
    id: id,
    userId: userId,
    userName: `User_${userId}`,
    courtId: court.id,
    rating: rating,
    comment: comment,
    createdAt: dateInPast100Days(),
  };
};
