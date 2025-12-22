import type { Location } from "./location";
import type { Review } from "./review";
import type { Sport, TennisSurfaceType } from "./sport";

export interface Court {
  id: string;
  name: string;
  location: Location;
  sport: Sport;
  numberOfCourts: number;
  reviews: Review[];
}

export interface TennisCourt extends Court {
  id: string;
  name: string;
  location: Location;
  sport: Sport.Tennis;
  surfaceType: TennisSurfaceType;
  numberOfCourts: number;
}
