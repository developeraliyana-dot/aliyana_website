import type { Locale } from "@/types";

export type GalleryCategory =
  | "rooms"
  | "pool"
  | "dining"
  | "event"
  | "exterior"
  | "interior";

export interface GalleryImage {
  id: number;
  src: string;
  alt: Record<Locale, string>;
  category: GalleryCategory;
  // intrinsic aspect ratio (width / height) used to reserve layout space
  aspect: number;
}

export const GALLERY: GalleryImage[] = [
  {
    id: 1,
    src: "/images/gallery/gallery-1.jpg",
    alt: {
      id: "Walkway taman dengan deretan vas keramik dan tanaman tropis",
      en: "Garden walkway lined with ceramic urns and tropical plants",
    },
    category: "exterior",
    aspect: 4 / 3,
  },
  {
    id: 2,
    src: "/images/gallery/gallery-2.jpg",
    alt: {
      id: "Kolam renang outdoor di malam hari dengan lampu temaram",
      en: "Outdoor swimming pool at night with warm lighting",
    },
    category: "pool",
    aspect: 4 / 3,
  },
  {
    id: 3,
    src: "/images/gallery/gallery-3.JPG",
    alt: {
      id: "Koridor menuju spa dengan relief dan pencahayaan lembut",
      en: "Spa corridor with stone relief and soft ambient lighting",
    },
    category: "interior",
    aspect: 3 / 2,
  },
  {
    id: 4,
    src: "/images/gallery/gallery-4.jpeg",
    alt: {
      id: "Pergola entrance dengan jalan setapak menuju kolam",
      en: "Pergola entrance pathway leading toward the pool",
    },
    category: "exterior",
    aspect: 16 / 9,
  },
  {
    id: 5,
    src: "/images/gallery/gallery-5.jpeg",
    alt: {
      id: "Lounge area dengan ornamen kuningan dan furnitur kayu vintage",
      en: "Lounge area with brass ornaments and vintage wood furniture",
    },
    category: "interior",
    aspect: 4 / 3,
  },
  {
    id: 6,
    src: "/images/gallery/gallery-6.jpg",
    alt: {
      id: "Kopi pagi disajikan di tepi kolam renang",
      en: "Morning coffee served by the poolside",
    },
    category: "dining",
    aspect: 3 / 2,
  },
];

export function galleryCategories(images: GalleryImage[]): GalleryCategory[] {
  const set = new Set<GalleryCategory>();
  images.forEach((img) => set.add(img.category));
  // stable order
  const order: GalleryCategory[] = [
    "rooms",
    "pool",
    "dining",
    "event",
    "exterior",
    "interior",
  ];
  return order.filter((c) => set.has(c));
}
