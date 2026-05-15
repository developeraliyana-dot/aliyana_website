import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/types";
import { ROOMS } from "@/content/rooms";
import { buildMetadata } from "@/lib/seo";
import { RoomsExplorer } from "@/components/sections/rooms-explorer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale,
    path: "/kamar",
    titleId: "Pilihan Kamar",
    titleEn: "Rooms",
    descId:
      "Telusuri pilihan kamar Aliyana Hotel & Resort Temanggung — Deluxe, Grand Deluxe, Superior, Superior Balcony, hingga Aliyana Suite. Filter berdasarkan tipe dan rentang harga.",
    descEn:
      "Explore Aliyana Hotel & Resort Temanggung rooms — Deluxe, Grand Deluxe, Superior, Superior Balcony, and Aliyana Suite. Filter by type and price range.",
  });
}

export default async function RoomsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tRooms = await getTranslations("rooms");

  const filterLabels = {
    title: tRooms("filters.title"),
    search: tRooms("filters.search"),
    searchPlaceholder: tRooms("filters.searchPlaceholder"),
    type: tRooms("filters.type"),
    priceRange: tRooms("filters.priceRange"),
    minPrice: tRooms("filters.minPrice"),
    maxPrice: tRooms("filters.maxPrice"),
    sort: tRooms("filters.sort"),
    sortRecommended: tRooms("filters.sortRecommended"),
    sortPriceAsc: tRooms("filters.sortPriceAsc"),
    sortPriceDesc: tRooms("filters.sortPriceDesc"),
    reset: tRooms("filters.reset"),
    empty: tRooms("filters.empty"),
    layoutGrid: tRooms("filters.layoutGrid"),
    layoutList: tRooms("filters.layoutList"),
    showFilters: tRooms("filters.showFilters"),
    hideFilters: tRooms("filters.hideFilters"),
  };

  const cardLabels = {
    size: tRooms("size"),
    occupancy: tRooms("occupancy"),
    guests: tRooms("guests"),
    priceFrom: tRooms("priceFrom"),
    perNight: tRooms("perNight"),
    viewDetail: tRooms("viewDetail"),
    bookRoom: tRooms("bookRoom"),
    amenities: tRooms("amenities"),
  };

  return (
    <>
      <section className="bg-ivory-200/60 py-14 md:py-20">
        <div className="container-content">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-brass-600">
            {tRooms("title")}
          </p>
          <h1 className="font-display text-h1 leading-tight text-charcoal-900">
            {tRooms("title")}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal-700">
            {tRooms("subtitle")}
          </p>
        </div>
      </section>

      <section className="container-content py-12 md:py-16">
        <RoomsExplorer
          rooms={ROOMS}
          locale={locale}
          filterLabels={filterLabels}
          cardLabels={cardLabels}
        />
      </section>
    </>
  );
}
