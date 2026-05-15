export type Locale = "id" | "en";

export type Localized<T> = Record<Locale, T>;

export interface Room {
  id: number;
  slug: string;
  name: Localized<string>;
  shortDescription: Localized<string>;
  description: Localized<string>;
  sizeM2: number;
  maxOccupancy: number;
  bedConfig: string;
  amenities: string[];
  images: { src: string; alt: string }[];
  priceFrom: number;
  bookingUrl: string;
}

export interface Facility {
  id: number;
  slug: string;
  name: Localized<string>;
  description: Localized<string>;
  category: "DINING" | "WELLNESS" | "EVENT" | "RECREATION";
  hours: string | null;
  imageUrl: string;
  iconName: string;
}

export interface Promo {
  id: number;
  slug: string;
  title: Localized<string>;
  description: Localized<string>;
  validFrom: string;
  validUntil: string;
  discount: { type: "PERCENT" | "FIXED"; value: number } | null;
  promoCode: string | null;
  termsUrl: string | null;
  imageUrl: string;
  isFeatured: boolean;
}

export interface Testimonial {
  id: number;
  guestName: string;
  origin: string | null;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: Localized<string>;
  source: "google" | "tripadvisor" | "traveloka" | "direct";
  date: string;
}

export interface ContactInquiryInput {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface RfpRequestInput {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  eventType: "MEETING" | "WEDDING" | "GATHERING" | "OTHER";
  eventDate: string;
  guestCount: number;
  budget?: number;
  notes?: string;
}

export interface ApiResponse<T> {
  ok: boolean;
  data?: T;
  error?: { code: string; message: string };
}
