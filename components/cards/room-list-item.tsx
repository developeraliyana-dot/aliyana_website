import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Bed, Maximize, Users, ArrowUpRight, Check } from "lucide-react";
import type { Room, Locale } from "@/types";
import { formatIDR } from "@/lib/utils";
import { Badge } from "@/components/ui/card";
import { AMENITY_LABELS } from "@/content/rooms";

export function RoomListItem({
  room,
  locale,
  labels,
}: {
  room: Room;
  locale: Locale;
  labels: {
    size: string;
    guests: string;
    priceFrom: string;
    perNight: string;
    viewDetail: string;
    bookRoom: string;
    amenities: string;
  };
}) {
  const cover = room.images[0];
  const visibleAmenities = room.amenities.slice(0, 6);
  const remainingCount = room.amenities.length - visibleAmenities.length;

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg bg-ivory-50 shadow-[var(--shadow-card)] transition-all hover:shadow-[var(--shadow-elevated)] md:flex-row">
      <Link
        href={`/kamar/${room.slug}`}
        className="relative block aspect-[16/10] flex-shrink-0 overflow-hidden bg-cinnamon-50 sm:aspect-[3/2] md:aspect-auto md:w-[42%] md:min-h-[280px]"
      >
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(max-width: 768px) 100vw, 42vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 md:p-7">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <Link href={`/kamar/${room.slug}`} className="inline-block">
              <h3 className="font-display text-xl font-medium leading-tight text-charcoal-900 transition-colors group-hover:text-cinnamon-700 md:text-2xl">
                {room.name[locale]}
              </h3>
            </Link>
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-charcoal-700">
              <span className="inline-flex items-center gap-1">
                <Maximize className="h-3.5 w-3.5 text-brass-600" aria-hidden />
                {room.sizeM2} m²
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-brass-600" aria-hidden />
                {room.maxOccupancy} {labels.guests}
              </span>
              <span className="inline-flex items-center gap-1">
                <Bed className="h-3.5 w-3.5 text-brass-600" aria-hidden />
                {room.bedConfig}
              </span>
            </div>
          </div>
          <ArrowUpRight
            className="hidden h-5 w-5 flex-shrink-0 text-cinnamon-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:block"
            aria-hidden
          />
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-charcoal-700 md:line-clamp-3">
          {room.shortDescription[locale]} {room.description[locale]}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5 md:mt-4">
          {visibleAmenities.slice(0, 4).map((a) => {
            const label = AMENITY_LABELS[a]?.[locale] ?? a;
            return (
              <Badge key={a} variant="outline" className="gap-1">
                <Check className="h-3 w-3 text-sindoro-500" aria-hidden />
                {label}
              </Badge>
            );
          })}
          {/* Show 2 more on md+ */}
          {visibleAmenities.slice(4, 6).map((a) => {
            const label = AMENITY_LABELS[a]?.[locale] ?? a;
            return (
              <Badge
                key={a}
                variant="outline"
                className="hidden gap-1 md:inline-flex"
              >
                <Check className="h-3 w-3 text-sindoro-500" aria-hidden />
                {label}
              </Badge>
            );
          })}
          {remainingCount > 0 && (
            <Badge variant="outline">+{remainingCount}</Badge>
          )}
        </div>

        <div className="mt-4 flex flex-col items-stretch justify-between gap-3 border-t border-charcoal-300/15 pt-4 sm:flex-row sm:items-end md:mt-5">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-charcoal-500">
              {labels.priceFrom}
            </p>
            <p className="font-display text-xl text-cinnamon-700 md:text-2xl">
              {formatIDR(room.priceFrom)}
              <span className="ml-1 text-xs font-normal text-charcoal-500">
                {labels.perNight}
              </span>
            </p>
          </div>
          <div className="flex w-full gap-2 sm:w-auto">
            <Link
              href={`/kamar/${room.slug}`}
              className="inline-flex h-11 flex-1 items-center justify-center rounded-md border border-cinnamon-500 px-4 text-sm font-medium text-cinnamon-500 transition-colors hover:bg-cinnamon-500 hover:text-ivory-50 sm:h-10 sm:flex-none"
            >
              {labels.viewDetail}
            </Link>
            <Link
              href={`/reservasi?room=${room.slug}`}
              className="inline-flex h-11 flex-1 items-center justify-center rounded-md bg-brass-500 px-5 text-sm font-medium text-charcoal-900 transition-colors hover:bg-brass-600 hover:text-ivory-50 sm:h-10 sm:flex-none"
            >
              {labels.bookRoom}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
