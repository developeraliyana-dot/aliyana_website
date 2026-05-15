import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/types";
import { GALLERY } from "@/content/gallery";
import { buildMetadata } from "@/lib/seo";
import { GalleryGrid } from "@/components/sections/gallery-grid";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale,
    path: "/galeri",
    titleId: "Galeri",
    titleEn: "Gallery",
    descId:
      "Galeri foto Aliyana Hotel & Resort Temanggung — taman tropis, kolam renang, lounge, koridor spa, dan suasana resort vintage.",
    descEn:
      "Photo gallery of Aliyana Hotel & Resort Temanggung — tropical garden, swimming pool, lounge, spa corridor, and vintage resort ambience.",
  });
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("gallery");

  const filterLabels = {
    all: t("filters.all"),
    rooms: t("filters.rooms"),
    pool: t("filters.pool"),
    dining: t("filters.dining"),
    event: t("filters.event"),
    exterior: t("filters.exterior"),
    interior: t("filters.interior"),
  };

  const lightboxLabels = {
    close: t("lightbox.close"),
    prev: t("lightbox.prev"),
    next: t("lightbox.next"),
    of: t("lightbox.of"),
  };

  return (
    <>
      {/* Page header */}
      <section className="bg-ivory-200/60 py-14 md:py-20">
        <div className="container-content">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-brass-600">
            {t("title")}
          </p>
          <h1 className="font-display text-h1 leading-tight text-charcoal-900">
            {t("title")}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal-700 md:text-lg">
            {t("intro")}
          </p>
        </div>
      </section>

      {/* Gallery grid */}
      <section className="container-content py-10 md:py-16">
        <GalleryGrid
          images={GALLERY}
          locale={locale}
          filterLabels={filterLabels}
          lightboxLabels={lightboxLabels}
          emptyLabel={t("empty")}
        />
      </section>
    </>
  );
}
