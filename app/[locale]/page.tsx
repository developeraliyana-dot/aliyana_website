import { getTranslations, setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/hero";
import { BookingWidget } from "@/components/sections/booking-widget";
import { SectionHeading } from "@/components/ui/card";
import { RoomCard } from "@/components/cards/room-card";
import { FacilityCard } from "@/components/cards/facility-card";
import { PromoCard } from "@/components/cards/promo-card";
import { TestimonialCarousel } from "@/components/sections/testimonial-carousel";
import { LocationMap } from "@/components/sections/location-map";
import { Link } from "@/i18n/navigation";
import { ROOMS } from "@/content/rooms";
import { FACILITIES } from "@/content/facilities";
import { PROMOS } from "@/content/promos";
import { TESTIMONIALS } from "@/content/testimonials";
import { buildMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import type { Locale } from "@/types";
import { ArrowRight } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale,
    path: "/",
    titleId: "Resort Klasik di Jantung Temanggung",
    titleEn: "A Classic Resort at the Heart of Temanggung",
    descId:
      "Aliyana Hotel & Resort Temanggung — kamar nyaman, kolam outdoor, ballroom hingga 240 tamu, dikelilingi Sumbing, Sindoro, Merapi, Merbabu.",
    descEn:
      "Aliyana Hotel & Resort Temanggung — comfortable rooms, outdoor pool, ballroom for 240 guests, surrounded by Sumbing, Sindoro, Merapi, Merbabu.",
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const tRooms = await getTranslations("rooms");
  const tFacilities = await getTranslations("facilities");
  const tPromo = await getTranslations("promo");
  const tCommon = await getTranslations("common");

  const featuredRooms = ROOMS.slice(0, 4);
  const featuredFacilities = FACILITIES.slice(0, 3);
  const featuredPromos = PROMOS.filter((p) => p.isFeatured);

  const facilityCategoryLabels = {
    DINING: tFacilities("categories.DINING"),
    WELLNESS: tFacilities("categories.WELLNESS"),
    EVENT: tFacilities("categories.EVENT"),
    RECREATION: tFacilities("categories.RECREATION"),
  };

  return (
    <>
      <Hero />

      <div className="container-content">
        <BookingWidget variant="floating" />
      </div>

      <section className="container-content py-20 md:py-24">
        <div className="grid gap-10 md:grid-cols-12 md:gap-16 md:items-center">
          <div className="md:col-span-7">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-brass-600">
              {t("introTitle")}
            </p>
            <h2 className="font-display text-h2 leading-tight text-charcoal-900">
              {t("introTitle")}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal-700">
              {t("introBody")}
            </p>
            <Link
              href="/tentang"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cinnamon-500 hover:text-cinnamon-700"
            >
              {tCommon("learnMore")}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
          <div className="md:col-span-5 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-cinnamon-50 p-5">
              <p className="font-display text-3xl text-cinnamon-700">4</p>
              <p className="mt-1 text-xs text-charcoal-700">Gunung mengelilingi</p>
            </div>
            <div className="rounded-lg bg-sindoro-50 p-5">
              <p className="font-display text-3xl text-sindoro-700">240</p>
              <p className="mt-1 text-xs text-charcoal-700">Kapasitas ballroom</p>
            </div>
            <div className="rounded-lg bg-brass-50 p-5">
              <p className="font-display text-3xl text-brass-700">4.4★</p>
              <p className="mt-1 text-xs text-charcoal-700">2.000+ ulasan Google</p>
            </div>
            <div className="rounded-lg bg-ivory-200 p-5">
              <p className="font-display text-3xl text-cinnamon-700">24/7</p>
              <p className="mt-1 text-xs text-charcoal-700">Resepsionis siap</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-content pb-20 md:pb-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow={t("roomsHeading")}
            title={t("roomsSubheading")}
          />
          <Link
            href="/kamar"
            className="inline-flex items-center gap-1 text-sm font-medium text-cinnamon-500 hover:text-cinnamon-700"
          >
            {tCommon("viewAll")}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredRooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              locale={locale}
              labels={{
                size: tRooms("size"),
                occupancy: tRooms("occupancy"),
                guests: tRooms("guests"),
                priceFrom: tRooms("priceFrom"),
                perNight: tRooms("perNight"),
                viewDetail: tRooms("viewDetail"),
              }}
            />
          ))}
        </div>
      </section>

      <section className="bg-ivory-200/60 py-20 md:py-24">
        <div className="container-content">
          <SectionHeading
            eyebrow={t("facilitiesHeading")}
            title={t("facilitiesSubheading")}
            align="center"
          />
          <div className="grid gap-5 md:grid-cols-3">
            {featuredFacilities.map((f) => (
              <FacilityCard
                key={f.id}
                facility={f}
                locale={locale}
                hoursLabel={tFacilities("hours")}
                categoryLabels={facilityCategoryLabels}
                noImageLabel={tFacilities("noImage")}
              />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/fasilitas"
              className="inline-flex items-center gap-1 text-sm font-medium text-cinnamon-500 hover:text-cinnamon-700"
            >
              {tCommon("viewAll")} fasilitas
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {featuredPromos.length > 0 && (
        <section className="container-content py-20 md:py-24">
          <SectionHeading
            eyebrow={t("promosHeading")}
            title={t("promosSubheading")}
          />
          <div className="grid gap-5 md:grid-cols-2">
            {featuredPromos.map((p) => (
              <PromoCard
                key={p.id}
                promo={p}
                locale={locale}
                validUntilLabel={tPromo("validUntil")}
                useCodeLabel={tPromo("useCode")}
              />
            ))}
          </div>
        </section>
      )}

      <section className="bg-cinnamon-500 py-20 text-ivory-50 md:py-24">
        <div className="container-content">
          <p className="mb-2 text-center text-xs font-medium uppercase tracking-[0.2em] text-brass-300">
            {t("testimonialsHeading")}
          </p>
          <h2 className="mb-12 text-center font-display text-h2 text-ivory-50">
            {t("testimonialsHeading")}
          </h2>
          <div className="text-ivory-50 [&_blockquote]:text-ivory-50 [&_p]:text-ivory-100/80 [&_h3]:text-ivory-50">
            <TestimonialCarousel testimonials={TESTIMONIALS.slice(0, 6)} locale={locale} />
          </div>
        </div>
      </section>

      <section className="container-content py-20 md:py-24">
        <SectionHeading
          eyebrow={t("locationHeading")}
          title={t("locationHeading")}
          description={t("locationBody")}
        />
        <LocationMap
          openMapsLabel={tCommon("openMaps")}
          hoursLabel={tFacilities("hours")}
        />
      </section>
    </>
  );
}

