import { COURTS } from "@/data/courts";
import { ImageSourcePropType } from "react-native";

export type CourtType = (typeof COURTS)[number];

const COURT_IMAGE_MAP: Record<string, ImageSourcePropType> = {
  "assets/courts/image1.jpg": require("@/assets/courts/image1.jpg"),
  "assets/courts/image2.jpg": require("@/assets/courts/image2.jpg"),
  "assets/courts/image3.jpg": require("@/assets/courts/image3.jpg"),
  "assets/courts/image4.jpg": require("@/assets/courts/image4.jpg"),
  "assets/courts/image5.jpg": require("@/assets/courts/image5.jpg"),
};

const FALLBACK_IMAGE = COURT_IMAGE_MAP["assets/courts/image1.jpg"];

export const getCourtImageFromPath = (path?: string): ImageSourcePropType => {
  if (path && COURT_IMAGE_MAP[path]) return COURT_IMAGE_MAP[path];
  return FALLBACK_IMAGE;
};

export const getCourtMainImage = (court: CourtType): ImageSourcePropType => {
  const mainPath = court.main_image_url || court.images?.[0];
  return getCourtImageFromPath(mainPath);
};

export const getCourtAllImages = (court: CourtType): ImageSourcePropType[] => {
  const paths =
    court.images && court.images.length > 0
      ? court.images
      : [court.main_image_url];
  const validPaths = (paths || []).filter(Boolean) as string[];
  if (validPaths.length === 0) return [FALLBACK_IMAGE];

  return validPaths.map((p) => getCourtImageFromPath(p));
};
