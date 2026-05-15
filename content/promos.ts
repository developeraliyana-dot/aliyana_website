import type { Promo } from "@/types";

export const PROMOS: Promo[] = [
  {
    id: 1,
    slug: "early-bird-2026",
    title: { id: "Early Bird 2026", en: "Early Bird 2026" },
    description: {
      id: "Pesan 30 hari sebelum tanggal menginap dan dapatkan diskon 20% untuk semua tipe kamar. Sudah termasuk sarapan untuk dua orang.",
      en: "Book 30 days ahead and get 20% off all room types. Breakfast for two included.",
    },
    validFrom: "2026-01-01",
    validUntil: "2026-12-31",
    discount: { type: "PERCENT", value: 20 },
    promoCode: "EARLYBIRD20",
    termsUrl: null,
    imageUrl: "/images/about.jpeg",
    isFeatured: true,
  },
  {
    id: 2,
    slug: "weekend-escape",
    title: { id: "Weekend Escape", en: "Weekend Escape" },
    description: {
      id: "Menginap minimal 2 malam di akhir pekan dan dapatkan welcome drink, sarapan, plus akses spa selama 30 menit gratis.",
      en: "Stay 2 nights on weekends and get a welcome drink, breakfast, plus a free 30-minute spa access.",
    },
    validFrom: "2026-04-01",
    validUntil: "2026-12-31",
    discount: { type: "PERCENT", value: 15 },
    promoCode: "WEEKEND15",
    termsUrl: null,
    imageUrl: "/images/pool-side.jpg",
    isFeatured: true,
  },
  {
    id: 3,
    slug: "honeymoon-package",
    title: { id: "Paket Honeymoon", en: "Honeymoon Package" },
    description: {
      id: "Paket spesial pasangan baru menikah—Aliyana Suite, romantic dinner, body massage couple 60 menit, dan late check-out hingga jam 14:00.",
      en: "A special package for newlyweds—Aliyana Suite, romantic dinner, 60-minute couple body massage, and late check-out until 14:00.",
    },
    validFrom: "2026-01-01",
    validUntil: "2026-12-31",
    discount: { type: "FIXED", value: 500000 },
    promoCode: "HONEYMOON",
    termsUrl: null,
    imageUrl: "/rooms/suite.jpg",
    isFeatured: false,
  },
];

export function getPromoBySlug(slug: string): Promo | undefined {
  return PROMOS.find((p) => p.slug === slug);
}
