export interface LatLng {
  latitude: number;
  longitude: number;
}

export interface Location extends LatLng {
  latitude: number;
  longitude: number;
  geohash: string;
}
