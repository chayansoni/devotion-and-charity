export type Language = "hindi" | "marathi" | "english";

export interface NavdurgaForm {
  name: string;
  hindiName: string;
  mantra: string;
  significance: string;
  color: string;
}

export interface ReviewData {
  author: string;
  isLocalGuide: boolean;
  reviewsCount?: number;
  photosCount?: number;
  rating: number;
  timeAgo: string;
  text: string;
  images?: string[];
}

export interface OfferingType {
  id: string;
  name: string;
  hindiName: string;
  icon: string;
  soundFrequency: number;
}

export interface BusyTime {
  hour: string;
  busyLevel: number;
  text: string;
}

export interface Temple {
  id: string;
  name: string;
  hindiName: string;
  slogan: string;
  description: string;
  bannerImage: string;
  address: string;
  plusCode: string;
  phone?: string;
  elevation: string;
  ratingScore: number;
  ratingCount: number;
  subTemples: string[];
  reviews: ReviewData[];
  busyTimes: BusyTime[];
  googleMapsUrl: string;
  lakeViewOrNearbyUrl: string;
  lakeViewOrNearbyLabel: string;
  deitiesImage: string;
  shikharaImage: string;
  highlights: {
    title: string;
    description: string;
    iconName: "clock" | "calendar" | "map-pin" | "home" | "shield";
  }[];
  tips: string[];
}

