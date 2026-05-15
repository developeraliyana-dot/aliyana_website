import type { Room } from "@/types";

export const ROOMS: Room[] = [
  {
    id: 1,
    slug: "deluxe",
    name: { id: "Deluxe Room", en: "Deluxe Room" },
    shortDescription: {
      id: "Pilihan paling terjangkau dengan kenyamanan esensial khas Aliyana.",
      en: "Our most affordable option with Aliyana's essential comforts.",
    },
    description: {
      id: "Deluxe Room hadir dengan tempat tidur king-size, dinding aksen marmer, dan furnitur kayu hangat khas Aliyana. Cocok untuk pasangan atau perjalanan singkat yang mencari ketenangan tanpa kompromi pada kualitas.",
      en: "Deluxe Room features a king-size bed, marble accent walls, and warm wooden furnishings signature to Aliyana. Ideal for couples or short stays seeking quiet comfort without compromise.",
    },
    sizeM2: 24,
    maxOccupancy: 2,
    bedConfig: "1 King",
    amenities: ["wifi", "ac", "tv", "minibar", "shower", "safe", "coffee", "desk"],
    images: [
      { src: "/rooms/deluxe-king-bed.jpg", alt: "Deluxe Room dengan king bed" },
    ],
    priceFrom: 395000,
    bookingUrl: "/id/reservasi?room=deluxe",
  },
  {
    id: 2,
    slug: "grand-deluxe",
    name: { id: "Grand Deluxe Room", en: "Grand Deluxe Room" },
    shortDescription: {
      id: "Lebih lapang dengan dua tempat tidur, ideal untuk teman atau keluarga kecil.",
      en: "Roomier with twin beds, great for friends or small families.",
    },
    description: {
      id: "Grand Deluxe menawarkan ruang yang lebih lapang dengan dua tempat tidur twin dan area kerja terpisah. Cocok untuk perjalanan bersama teman atau keluarga kecil. Detail kayu dan jendela besar menghadirkan suasana resort yang asri.",
      en: "Grand Deluxe offers a more open layout with two twin beds and a dedicated work area—perfect for travel with friends or small families. Wood details and large windows bring a serene resort feel.",
    },
    sizeM2: 30,
    maxOccupancy: 2,
    bedConfig: "2 Twin",
    amenities: ["wifi", "ac", "tv", "minibar", "shower", "safe", "coffee", "desk", "garden_view"],
    images: [
      { src: "/rooms/grand-deluxe-twin.jpg", alt: "Grand Deluxe Room dengan twin bed" },
    ],
    priceFrom: 430000,
    bookingUrl: "/id/reservasi?room=grand-deluxe",
  },
  {
    id: 3,
    slug: "superior",
    name: { id: "Superior Room", en: "Superior Room" },
    shortDescription: {
      id: "Kamar superior yang lebih lega dengan view taman dan suasana resort yang asri.",
      en: "A more spacious superior room with garden views and serene resort ambience.",
    },
    description: {
      id: "Superior Room menyajikan ruang yang lebih lega dengan dua tempat tidur dan pemandangan taman tropis Aliyana. Lantai parket, sentuhan vintage, dan area duduk yang nyaman menjadikan kamar ini favorit untuk liburan akhir pekan.",
      en: "Superior Room features a roomier layout with two beds and a view of Aliyana's tropical garden. Parquet floors, vintage touches, and a cozy seating area make it a favorite for weekend getaways.",
    },
    sizeM2: 36,
    maxOccupancy: 3,
    bedConfig: "2 Twin / 1 King",
    amenities: ["wifi", "ac", "tv", "minibar", "bathtub", "safe", "coffee", "desk", "garden_view"],
    images: [
      { src: "/rooms/superior.jpg", alt: "Superior Room interior" },
    ],
    priceFrom: 500000,
    bookingUrl: "/id/reservasi?room=superior",
  },
  {
    id: 4,
    slug: "superior-balcony",
    name: { id: "Superior Balcony", en: "Superior Balcony" },
    shortDescription: {
      id: "Superior dengan balkon pribadi—nikmati udara segar Temanggung dari kamar.",
      en: "Superior with a private balcony—enjoy Temanggung's fresh air from your room.",
    },
    description: {
      id: "Superior Balcony menambahkan balkon pribadi pada kamar Superior, memungkinkan Anda menyeruput kopi pagi sambil menikmati udara sejuk Temanggung. Pemandangan ke arah taman atau kolam menjadi pelengkap istimewa untuk menginap Anda.",
      en: "Superior Balcony adds a private balcony to the Superior layout, letting you sip morning coffee while enjoying Temanggung's cool air. Views over the garden or pool make for a special touch.",
    },
    sizeM2: 38,
    maxOccupancy: 2,
    bedConfig: "1 King",
    amenities: ["wifi", "ac", "tv", "minibar", "bathtub", "safe", "coffee", "desk", "balcony", "pool_view"],
    images: [
      { src: "/rooms/superior-balcony.jpg", alt: "Superior Balcony dengan balkon pribadi" },
    ],
    priceFrom: 570000,
    bookingUrl: "/id/reservasi?room=superior-balcony",
  },
  {
    id: 5,
    slug: "suite",
    name: { id: "Aliyana Suite", en: "Aliyana Suite" },
    shortDescription: {
      id: "Suite mewah dengan tempat tidur kanopi dan sentuhan honeymoon istimewa.",
      en: "A luxury suite with a canopy bed and special honeymoon touches.",
    },
    description: {
      id: "Aliyana Suite adalah pilihan terlengkap kami—tempat tidur kanopi, ruang lega, dan detail dekorasi pernikahan yang romantis. Sentuhan vintage dipadu dengan kemewahan modern, lengkap dengan area lounge dan kamar mandi marmer. Pilihan istimewa untuk honeymoon atau perjalanan istimewa.",
      en: "Aliyana Suite is our flagship—a canopy bed, spacious living area, and romantic wedding-style touches. Vintage details meet modern luxury with a lounge area and marble bathroom. The choice for honeymoons or special occasions.",
    },
    sizeM2: 64,
    maxOccupancy: 2,
    bedConfig: "1 King (Canopy)",
    amenities: ["wifi", "ac", "tv", "minibar", "bathtub", "safe", "coffee", "desk", "lounge", "mountain_view", "premium_amenities"],
    images: [
      { src: "/rooms/suite.jpg", alt: "Aliyana Suite dengan tempat tidur kanopi" },
    ],
    priceFrom: 1230000,
    bookingUrl: "/id/reservasi?room=suite",
  },
];

export const AMENITY_LABELS: Record<string, { id: string; en: string }> = {
  wifi: { id: "WiFi gratis", en: "Free WiFi" },
  ac: { id: "AC", en: "Air Conditioning" },
  tv: { id: "TV satelit", en: "Satellite TV" },
  minibar: { id: "Minibar", en: "Minibar" },
  shower: { id: "Shower", en: "Shower" },
  bathtub: { id: "Bathtub", en: "Bathtub" },
  safe: { id: "Safety box", en: "Safety deposit box" },
  coffee: { id: "Pembuat kopi/teh", en: "Coffee/tea maker" },
  desk: { id: "Meja kerja", en: "Work desk" },
  lounge: { id: "Lounge area", en: "Lounge area" },
  balcony: { id: "Balkon pribadi", en: "Private balcony" },
  garden_view: { id: "View taman", en: "Garden view" },
  pool_view: { id: "View kolam", en: "Pool view" },
  mountain_view: { id: "View gunung", en: "Mountain view" },
  premium_amenities: { id: "Premium amenities", en: "Premium amenities" },
};

export function getRoomBySlug(slug: string): Room | undefined {
  return ROOMS.find((r) => r.slug === slug);
}
