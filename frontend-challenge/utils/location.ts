import { LatLng } from "@/types/location";
import haversine from "haversine-distance";
import ngeohash from "ngeohash";

export const TIME_SQUARE_LATLNG: LatLng = {
  latitude: 40.758896,
  longitude: -73.98513,
};

export const TIME_SQUARE_GEOHASH = ngeohash.encode(
  TIME_SQUARE_LATLNG.latitude,
  TIME_SQUARE_LATLNG.longitude
);

export const distanceInMetersBetweenGeohashes = (
  target: string,
  origin: string
) => {
  const p1 = ngeohash.decode(target);
  const p2 = ngeohash.decode(origin);

  return haversine(
    p1 as { latitude: number; longitude: number },
    p2 as { latitude: number; longitude: number }
  );
};

export function getHumanReadableDistance(distanceInMeters: number): string {
  if (distanceInMeters > 1000) {
    const distanceMeters = distanceInMeters / 1000;

    return `${distanceMeters.toFixed(1)} km`;
  } else {
    return `${Math.floor(distanceInMeters)} m`;
  }
}
