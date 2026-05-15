import type { ComponentType } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Bed,
  Maximize,
  Users,
  Check,
  type LucideProps,
} from "lucide-react";
import type { Locale } from "@/types";
import { ROOMS, AMENITY_LABELS, getRoomBySlug } from "@/content/rooms";
import { HOTEL } from "@/content/hotel";
import { Link } from "@/i18n/navigation";
import { buildMetadata } from "@/lib/seo";
import { RoomCard } from "@/components/cards/room-card";
import { formatIDR } from "@/lib/utils";
import { routing } from "@/i18n/routing";

type PageParams = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    ROOMS.map((room) => ({ locale, slug: room.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { locale, slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) {
    return {
      title: locale === "id" ? "Kamar tidak ditemukan" : "Room not found",
    };
  }
  return buildMetadata({
    locale,
    path: `/kamar/${slug}`,
    titleId: room.name.id,
    titleEn: room.name.en,
    descId: room.shortDescription.id,
    descEn: room.shortDescription.en,
    ogImage: room.images[0]?.src,
  });
}

export default async function RoomDetailPage({ params }: PageParams) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const room = getRoomBySlug(slug);
  if (!room) notFound();

  const t = await getTranslations("rooms");
  const tCommon = await getTranslations("common");

  const cover = room.images[0];
  const relatedRooms = ROOMS.filter((r) => r.slug !== slug).slice(0, 3);

  const aboutHeading = locale === "id" ? "Tentang Kamar" : "About This Room";
  const cancellationNote =
    locale === "id"
      ? "Konfirmasi dalam 1×24 jam. Bebas batal hingga 48 jam sebelum check-in."
      : "Confirmed within 24 hours. Free cancellation up to 48 hours before check-in.";

  const roomReservationMessage =
    locale === "id"
      ? `Halo Aliyana, saya ingin memesan kamar ${room.name.id}.\n_Message from website aliyana_`
      : `Hello Aliyana, I'd like to book the ${room.name.en}.\n_Message from website aliyana_`;
  const roomReservationUrl = `https://wa.me/${HOTEL.whatsappRaw}?text=${encodeURIComponent(
    roomReservationMessage,
  )}`;

  return (
    <>
      <section className="relative h-[55vh] min-h-[380px] overflow-hidden md:h-[65vh]">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/75 via-charcoal-900/15 to-charcoal-900/30" />
        <div className="container-content absolute inset-x-0 bottom-0 pb-10 md:pb-14">
          <Link
            href="/kamar"
            className="inline-flex items-center gap-1.5 text-sm text-ivory-50/85 transition-colors hover:text-ivory-50"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            {t("title")}
          </Link>
          <h1 className="mt-3 max-w-3xl font-display text-h1 leading-tight !text-white">
            {room.name[locale]}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
            {room.shortDescription[locale]}
          </p>
        </div>
      </section>

      <section className="container-content py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
          <div className="lg:col-span-2">
            <div className="flex flex-wrap gap-x-6 gap-y-4 border-b border-charcoal-300/15 pb-6">
              <Stat
                icon={Maximize}
                label={t("size")}
                value={`${room.sizeM2} m²`}
              />
              <Stat
                icon={Users}
                label={t("occupancy")}
                value={`${room.maxOccupancy} ${t("guests")}`}
              />
              <Stat icon={Bed} label={t("bed")} value={room.bedConfig} />
            </div>

            <div className="mt-8">
              <h2 className="font-display text-h3 text-charcoal-900">
                {aboutHeading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-charcoal-700">
                {room.description[locale]}
              </p>
            </div>

            <div className="mt-10">
              <h2 className="font-display text-h3 text-charcoal-900">
                {t("amenities")}
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {room.amenities.map((a) => {
                  const label = AMENITY_LABELS[a]?.[locale] ?? a;
                  return (
                    <li
                      key={a}
                      className="flex items-center gap-2.5 text-sm text-charcoal-700"
                    >
                      <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-sindoro-50 text-sindoro-500">
                        <Check className="h-3.5 w-3.5" aria-hidden />
                      </span>
                      {label}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-1">
            <div className="rounded-lg bg-ivory-50 p-6 shadow-[var(--shadow-card)] lg:sticky lg:top-24">
              <p className="text-[11px] uppercase tracking-wider text-charcoal-500">
                {t("priceFrom")}
              </p>
              <p className="mt-1 font-display text-3xl text-cinnamon-700">
                {formatIDR(room.priceFrom)}
              </p>
              <p className="text-xs text-charcoal-500">{t("perNight")}</p>

              <div className="mt-5">
                <a
                  href={roomReservationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-full items-center justify-center rounded-md bg-brass-500 px-5 text-sm font-medium text-charcoal-900 transition-colors hover:bg-brass-600 hover:text-ivory-50"
                >
                  {t("bookRoom")}
                </a>
              </div>

              <p className="mt-4 border-t border-charcoal-300/15 pt-4 text-xs leading-relaxed text-charcoal-500">
                {cancellationNote}
              </p>
            </div>
          </aside>
        </div>
      </section>

      {relatedRooms.length > 0 && (
        <section className="bg-ivory-200/60 py-16 md:py-20">
          <div className="container-content">
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 className="font-display text-h2 leading-tight text-charcoal-900">
                {t("relatedRooms")}
              </h2>
              <Link
                href="/kamar"
                className="inline-flex items-center gap-1 text-sm font-medium text-cinnamon-500 hover:text-cinnamon-700"
              >
                {tCommon("viewAll")}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedRooms.map((r) => (
                <RoomCard
                  key={r.id}
                  room={r}
                  locale={locale}
                  labels={{
                    size: t("size"),
                    occupancy: t("occupancy"),
                    guests: t("guests"),
                    priceFrom: t("priceFrom"),
                    perNight: t("perNight"),
                    viewDetail: t("viewDetail"),
                  }}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: ComponentType<LucideProps>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cinnamon-50 text-cinnamon-500">
        <Icon className="h-4 w-4" aria-hidden />
      </div>
      <div>
        <p className="text-[11px] uppercase tracking-wider text-charcoal-500">
          {label}
        </p>
        <p className="text-sm font-medium text-charcoal-900">{value}</p>
      </div>
    </div>
  );
}
