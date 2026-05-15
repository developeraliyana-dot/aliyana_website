import type { Metadata } from "next";

const SITE = "https://aliyanahotelresort.com";
const HOTEL_NAME = "Aliyana Hotel & Resort";

export interface BuildMetaOptions {
  titleId: string;
  titleEn: string;
  descId: string;
  descEn: string;
  path: string;
  locale: "id" | "en";
  ogImage?: string;
  noindex?: boolean;
}

export function buildMetadata(opts: BuildMetaOptions): Metadata {
  const isId = opts.locale === "id";
  const title = isId ? opts.titleId : opts.titleEn;
  const description = isId ? opts.descId : opts.descEn;
  const url = `${SITE}/${opts.locale}${opts.path === "/" ? "" : opts.path}`;
  const path = opts.path === "/" ? "" : opts.path;

  return {
    title: `${title} | ${HOTEL_NAME} Temanggung`,
    description,
    metadataBase: new URL(SITE),
    alternates: {
      canonical: url,
      languages: {
        id: `${SITE}/id${path}`,
        en: `${SITE}/en${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: HOTEL_NAME,
      images: [opts.ogImage ?? `${SITE}/images/og/default.jpg`],
      locale: isId ? "id_ID" : "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
    robots: opts.noindex ? { index: false, follow: false } : undefined,
  };
}

export function hotelJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: HOTEL_NAME,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. KH Agus Salim No.7",
      addressLocality: "Temanggung",
      addressRegion: "Jawa Tengah",
      postalCode: "56212",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -7.3131721,
      longitude: 110.1780272,
    },
    telephone: "+62-293-491543",
    starRating: { "@type": "Rating", ratingValue: 4 },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: 4.4,
      reviewCount: 2010,
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Outdoor pool" },
      { "@type": "LocationFeatureSpecification", name: "Free WiFi" },
      { "@type": "LocationFeatureSpecification", name: "Spa" },
      { "@type": "LocationFeatureSpecification", name: "Gym" },
      { "@type": "LocationFeatureSpecification", name: "Restaurant" },
      { "@type": "LocationFeatureSpecification", name: "Free parking" },
    ],
    image: [`${SITE}/images/og/hotel-front.jpg`],
    url: SITE,
  };
}
