import Image from "next/image";
import { Clock, ImageOff } from "lucide-react";
import type { Facility, Locale } from "@/types";
import { Badge } from "@/components/ui/card";

const CATEGORY_TONE: Record<Facility["category"], "default" | "sindoro" | "promo" | "outline"> = {
  DINING: "default",
  WELLNESS: "sindoro",
  EVENT: "outline",
  RECREATION: "promo",
};

export function FacilityCard({
  facility,
  locale,
  hoursLabel,
  categoryLabels,
  noImageLabel = "Foto akan segera hadir",
}: {
  facility: Facility;
  locale: Locale;
  hoursLabel: string;
  categoryLabels: Record<Facility["category"], string>;
  noImageLabel?: string;
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg bg-ivory-50 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-elevated)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-cinnamon-50">
        {facility.imageUrl ? (
          <Image
            src={facility.imageUrl}
            alt={facility.name[locale]}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-cinnamon-50/60 text-charcoal-500">
            <ImageOff className="h-9 w-9 text-cinnamon-300" aria-hidden />
            <p className="text-xs font-medium">{noImageLabel}</p>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={CATEGORY_TONE[facility.category]}>
            {categoryLabels[facility.category]}
          </Badge>
          {facility.hours && (
            <span className="inline-flex items-center gap-1 text-xs text-charcoal-500">
              <Clock className="h-3 w-3" aria-hidden />
              {facility.hours}
            </span>
          )}
        </div>
        <h3 className="font-display text-lg font-medium text-charcoal-900">
          {facility.name[locale]}
        </h3>
        <p className="text-sm leading-relaxed text-charcoal-700">
          {facility.description[locale]}
        </p>
        {facility.hours && (
          <p className="mt-auto pt-2 text-xs text-charcoal-500">
            {hoursLabel}: {facility.hours}
          </p>
        )}
      </div>
    </article>
  );
}
