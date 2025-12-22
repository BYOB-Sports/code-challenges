import ngeohash from "ngeohash";
import {
  Config,
  adjectives,
  animals,
  uniqueNamesGenerator,
} from "unique-names-generator";
import { Sport, TennisSurfaceType } from "../types/sport";

import type { TennisCourt } from "../types/court";
import type { LatLng, Location } from "../types/location";
// import type { Sport } from '../types/sport';

const surfaceTypes = Object.values(TennisSurfaceType);

const config: Config = {
  dictionaries: [adjectives, animals],
  separator: " ",
  style: "capital",
};

export const createMockTennisCourt = (id: string): TennisCourt => {
  const randName = uniqueNamesGenerator({ ...config, seed: id });
  // Time Square is 40.758896, -73.985130
  const latLng: LatLng = {
    latitude: 40.758896 + (Math.random() - 0.5) * 0.5,
    longitude: -73.98513 + (Math.random() - 0.5) * 0.5,
  };
  const geohash: string = ngeohash.encode(latLng.latitude, latLng.longitude);
  const surfaceType: TennisSurfaceType =
    surfaceTypes[Math.floor(Math.random() * surfaceTypes.length)];

  return {
    id,
    name: `${randName}'s Court`,
    location: {
      ...latLng,
      geohash,
    } as Location,
    sport: Sport.Tennis,
    surfaceType,
    numberOfCourts: Math.floor(Math.random() * 5) + 1,
    reviews: [],
  };
};
