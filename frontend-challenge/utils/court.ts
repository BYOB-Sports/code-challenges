import { Court } from "@/types/court";
import {
  distanceInMetersBetweenGeohashes,
  getHumanReadableDistance,
  TIME_SQUARE_GEOHASH,
} from "./location";

export const getCourtMetadata = (court: Court) => {
  const { location } = court;
  const distanceFromUser = getHumanReadableDistance(
    distanceInMetersBetweenGeohashes(location.geohash, TIME_SQUARE_GEOHASH)
  );
  const averageRating =
    court.reviews.length > 0
      ? (
          court.reviews.reduce((sum, review) => sum + review.rating, 0) /
          court.reviews.length
        ).toFixed(1)
      : "N/A";

  return {
    distanceFromUser,
    averageRating,
  };
};
