import type { Facility } from "@/types";

export const FACILITIES: Facility[] = [
  {
    id: 1,
    slug: "kayu-manis-resto",
    name: { id: "Kayu Manis Resto", en: "Kayu Manis Restaurant" },
    description: {
      id: "Restoran semi-outdoor di samping kolam renang menyajikan masakan lokal Indonesia dengan cita rasa rumahan. Sarapan, makan siang, hingga makan malam—semuanya disajikan dengan latar pemandangan taman.",
      en: "A semi-outdoor restaurant beside the pool, serving local Indonesian cuisine with a homemade touch. Breakfast through dinner, served against a garden backdrop.",
    },
    category: "DINING",
    hours: "06:00 - 22:00",
    imageUrl: "/images/resto.jpeg",
    iconName: "utensils",
  },
  {
    id: 2,
    slug: "cinnamon-cafe",
    name: { id: "Cinnamon Cafe", en: "Cinnamon Cafe" },
    description: {
      id: "Kafe nyaman untuk kopi pagi, meeting santai, atau snack sore. Pilihan kopi specialty lokal dan kue rumahan.",
      en: "A cozy cafe for morning coffee, casual meetings, or afternoon snacks. Local specialty coffee and homemade pastries.",
    },
    category: "DINING",
    hours: "07:00 - 22:00",
    imageUrl: "/images/cinammon-cafe-1.jpg",
    iconName: "coffee",
  },
  {
    id: 3,
    slug: "srikandi-spa",
    name: { id: "Srikandi Spa", en: "Srikandi Spa" },
    description: {
      id: "Layanan spa dengan teknik tradisional Jawa untuk relaksasi mendalam. Pijat lulur, body scrub, dan facial menggunakan bahan-bahan alami.",
      en: "Spa services with traditional Javanese techniques for deep relaxation. Lulur massage, body scrub, and facials using natural ingredients.",
    },
    category: "WELLNESS",
    hours: "10:00 - 21:00",
    imageUrl: "",
    iconName: "flower",
  },
  {
    id: 4,
    slug: "asana-gym",
    name: { id: "Asana Gym & Fitness", en: "Asana Gym & Fitness" },
    description: {
      id: "Gym lengkap dengan peralatan kardio dan strength. Tetap aktif selama menginap dengan suasana yang tenang dan udara segar.",
      en: "A complete gym with cardio and strength equipment. Stay active during your stay in a calm setting with fresh mountain air.",
    },
    category: "WELLNESS",
    hours: "06:00 - 22:00",
    imageUrl: "/images/gym-1.jpg",
    iconName: "dumbbell",
  },
  {
    id: 5,
    slug: "swimming-pool",
    name: { id: "Outdoor Swimming Pool", en: "Outdoor Swimming Pool" },
    description: {
      id: "Kolam renang outdoor dengan suasana taman tropis. Area lounge dengan deck chair untuk berjemur, dan kolam anak terpisah untuk si kecil.",
      en: "An outdoor pool with tropical garden ambiance. Lounge area with deck chairs for sunbathing, plus a separate kids' pool.",
    },
    category: "RECREATION",
    hours: "06:00 - 21:00",
    imageUrl: "/images/pool.jpg",
    iconName: "waves",
  },
  {
    id: 6,
    slug: "ballroom",
    name: { id: "Ballroom & Meeting Room", en: "Ballroom & Meeting Room" },
    description: {
      id: "Ballroom mewah dengan kapasitas hingga 240 tamu, dapat dibagi menjadi 3 ruangan modular untuk 10-50 tamu. Cocok untuk pernikahan, gathering korporat, hingga seminar.",
      en: "A luxury ballroom up to 240 guests, divisible into 3 modular rooms for 10-50 guests. Perfect for weddings, corporate gatherings, and seminars.",
    },
    category: "EVENT",
    hours: "Berdasarkan booking",
    imageUrl: "/images/ballroom-1.jpg",
    iconName: "users",
  },
];

export function getFacilityBySlug(slug: string): Facility | undefined {
  return FACILITIES.find((f) => f.slug === slug);
}
