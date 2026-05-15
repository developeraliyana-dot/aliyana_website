import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Bed, Maximize, Users, ArrowUpRight } from "lucide-react";
import type { Room, Locale } from "@/types";
import { formatIDR } from "@/lib/utils";

export function RoomCard({
  room,
  locale,
  labels,
}: {
  room: Room;
  locale: Locale;
  labels: { size: string; occupancy: string; guests: string; priceFrom: string; perNight: string; viewDetail: string };
}) {
  const cover = room.images[0];
  return (
    <Link
      href={`/kamar/${room.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-lg bg-ivory-50 shadow-[var(--shadow-card)] transition-all hover:shadow-[var(--shadow-elevated)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-cinnamon-50">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-medium leading-tight text-charcoal-900">
            {room.name[locale]}
          </h3>
          <ArrowUpRight
            className="h-4 w-4 flex-shrink-0 text-cinnamon-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </div>
        <p className="mt-2 line-clamp-2 text-sm text-charcoal-700">
          {room.shortDescription[locale]}
        </p>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-charcoal-700">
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

        <div className="mt-5 flex items-end justify-between border-t border-charcoal-300/15 pt-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-charcoal-500">
              {labels.priceFrom}
            </p>
            <p className="font-display text-lg text-cinnamon-700">
              {formatIDR(room.priceFrom)}
              <span className="ml-1 text-xs font-normal text-charcoal-500">
                {labels.perNight}
              </span>
            </p>
          </div>
          {/* <span className="text-xs font-medium text-cinnamon-500">
            {labels.viewDetail}
          </span> */}
        </div>
      </div>
    </Link>
  );
}
