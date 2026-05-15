import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale, Facility } from "@/types";
import { Link } from "@/i18n/navigation";
import { FACILITIES } from "@/content/facilities";
import { buildMetadata } from "@/lib/seo";
import { FacilitiesExplorer } from "@/components/sections/facilities-explorer";
import {
  Wifi,
  Clock as ClockIcon,
  Car,
  Trees,
  Compass,
  Shirt,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale,
    path: "/fasilitas",
    titleId: "Fasilitas Hotel",
    titleEn: "Hotel Facilities",
    descId:
      "Fasilitas Aliyana Hotel & Resort Temanggung — Kayu Manis Resto, Cinnamon Cafe, Srikandi Spa, Asana Gym, kolam outdoor, dan ballroom hingga 240 tamu.",
    descEn:
      "Aliyana Hotel & Resort Temanggung facilities — Kayu Manis Resto, Cinnamon Cafe, Srikandi Spa, Asana Gym, outdoor pool, and a ballroom for up to 240 guests.",
  });
}

interface ExtraAmenity {
  key: "wifi" | "frontDesk" | "parking" | "garden" | "concierge" | "laundry";
  icon: LucideIcon;
}

const EXTRA_AMENITIES: ExtraAmenity[] = [
  { key: "wifi", icon: Wifi },
  { key: "frontDesk", icon: ClockIcon },
  { key: "parking", icon: Car },
  { key: "garden", icon: Trees },
  { key: "concierge", icon: Compass },
  { key: "laundry", icon: Shirt },
];

export default async function FacilitiesPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("facilities");

  const categoryLabels: Record<Facility["category"], string> = {
    DINING: t("categories.DINING"),
    WELLNESS: t("categories.WELLNESS"),
    EVENT: t("categories.EVENT"),
    RECREATION: t("categories.RECREATION"),
  };

  return (
    <>
      {/* Page header */}
      <section className="bg-ivory-200/60 py-14 md:py-20">
        <div className="container-content">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-brass-600">
            {t("highlights")}
          </p>
          <h1 className="font-display text-h1 leading-tight text-charcoal-900">
            {t("title")}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal-700 md:text-lg">
            {t("intro")}
          </p>
        </div>
      </section>

      {/* Facilities explorer */}
      <section className="container-content py-12 md:py-20">
        <FacilitiesExplorer
          facilities={FACILITIES}
          locale={locale}
          labels={{
            hours: t("hours"),
            highlights: t("highlights"),
            filterAll: t("filterAll"),
            empty: t("empty"),
            noImage: t("noImage"),
            categories: categoryLabels,
          }}
        />
      </section>

      {/* Extra amenities */}
      <section className="bg-ivory-200/60 py-14 md:py-20">
        <div className="container-content">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-brass-600">
              {t("extraTitle")}
            </p>
            <h2 className="font-display text-h2 leading-tight text-charcoal-900">
              {t("extraTitle")}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal-700">
              {t("extraSubtitle")}
            </p>
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {EXTRA_AMENITIES.map(({ key, icon: Icon }) => (
              <li
                key={key}
                className="flex gap-4 rounded-lg border border-charcoal-300/15 bg-ivory-50 p-5 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-elevated)]"
              >
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-md bg-cinnamon-50 text-cinnamon-700">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-medium text-charcoal-900">
                    {t(`extra.${key}`)}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal-700">
                    {t(`extra.${key}Desc`)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA strip */}
      <section className="bg-cinnamon-500 py-14 text-ivory-50 md:py-20">
        <div className="container-content">
          <div className="grid items-center gap-6 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-8">
              <h2 className="font-display text-h2 leading-tight text-ivory-50">
                {t("ctaTitle")}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ivory-100/80">
                {t("ctaBody")}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:col-span-4 md:flex-col md:items-stretch lg:flex-row">
              <Link
                href="/kamar"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-brass-500 px-6 text-sm font-medium text-charcoal-900 transition-colors hover:bg-brass-600 hover:text-ivory-50"
              >
                {t("ctaPrimary")}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/kontak"
                className="inline-flex h-12 items-center justify-center rounded-md border border-ivory-50/40 px-6 text-sm font-medium text-ivory-50 transition-colors hover:bg-ivory-50/10"
              >
                {t("ctaSecondary")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
