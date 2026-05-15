"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Clock,
  Utensils,
  Coffee,
  Flower,
  Dumbbell,
  Waves,
  Users,
  LayoutGrid,
  ImageOff,
  type LucideIcon,
} from "lucide-react";
import type { Facility, Locale } from "@/types";
import { Badge } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  utensils: Utensils,
  coffee: Coffee,
  flower: Flower,
  dumbbell: Dumbbell,
  waves: Waves,
  users: Users,
};

const CATEGORY_ICON: Record<Facility["category"], LucideIcon> = {
  DINING: Utensils,
  WELLNESS: Flower,
  EVENT: Users,
  RECREATION: Waves,
};

const CATEGORY_TONE: Record<
  Facility["category"],
  "default" | "sindoro" | "promo" | "outline"
> = {
  DINING: "default",
  WELLNESS: "sindoro",
  EVENT: "outline",
  RECREATION: "promo",
};

type CategoryFilter = "ALL" | Facility["category"];

export function FacilitiesExplorer({
  facilities,
  locale,
  labels,
}: {
  facilities: Facility[];
  locale: Locale;
  labels: {
    hours: string;
    highlights: string;
    filterAll: string;
    empty: string;
    noImage: string;
    categories: Record<Facility["category"], string>;
  };
}) {
  const [active, setActive] = useState<CategoryFilter>("ALL");

  const categories = useMemo(() => {
    const set = new Set<Facility["category"]>();
    facilities.forEach((f) => set.add(f.category));
    return Array.from(set);
  }, [facilities]);

  const filtered = useMemo(() => {
    if (active === "ALL") return facilities;
    return facilities.filter((f) => f.category === active);
  }, [facilities, active]);

  return (
    <div>
      {/* Category filter chips */}
      <div className="-mx-5 mb-10 overflow-x-auto px-5 md:mx-0 md:overflow-visible md:px-0">
        <div className="flex min-w-max items-center gap-2 md:flex-wrap">
          <FilterChip
            label={labels.filterAll}
            icon={LayoutGrid}
            active={active === "ALL"}
            onClick={() => setActive("ALL")}
          />
          {categories.map((cat) => {
            const Icon = CATEGORY_ICON[cat];
            return (
              <FilterChip
                key={cat}
                label={labels.categories[cat]}
                icon={Icon}
                active={active === cat}
                onClick={() => setActive(cat)}
              />
            );
          })}
        </div>
      </div>

      {/* Facilities list */}
      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-charcoal-300/40 bg-ivory-50 p-10 text-center">
          <p className="text-sm text-charcoal-700">{labels.empty}</p>
        </div>
      ) : (
        <div className="space-y-14 md:space-y-20">
          {filtered.map((facility, idx) => {
            const Icon = ICON_MAP[facility.iconName] ?? LayoutGrid;
            const reverse = idx % 2 === 1;
            return (
              <article
                key={facility.id}
                className="grid items-center gap-6 md:grid-cols-12 md:gap-10 lg:gap-14"
              >
                <div
                  className={cn(
                    "md:col-span-7",
                    reverse && "md:order-2",
                  )}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-cinnamon-50 shadow-[var(--shadow-card)] sm:aspect-[16/10] md:aspect-[5/4]">
                    {facility.imageUrl ? (
                      <Image
                        src={facility.imageUrl}
                        alt={facility.name[locale]}
                        fill
                        sizes="(max-width: 768px) 100vw, 58vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-cinnamon-50 to-ivory-200 text-charcoal-500">
                        <ImageOff
                          className="h-12 w-12 text-cinnamon-300 md:h-14 md:w-14"
                          aria-hidden
                        />
                        <p className="text-sm font-medium">{labels.noImage}</p>
                      </div>
                    )}
                    <div className="absolute left-4 top-4">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory-50/95 text-cinnamon-500 shadow-[var(--shadow-card)] backdrop-blur">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  className={cn(
                    "md:col-span-5",
                    reverse && "md:order-1",
                  )}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={CATEGORY_TONE[facility.category]}>
                      {labels.categories[facility.category]}
                    </Badge>
                    {facility.hours && (
                      <span className="inline-flex items-center gap-1 text-xs text-charcoal-500">
                        <Clock className="h-3 w-3" aria-hidden />
                        {facility.hours}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3 font-display text-h3 leading-tight text-charcoal-900 md:text-h2">
                    {facility.name[locale]}
                  </h2>

                  <p className="mt-3 text-base leading-relaxed text-charcoal-700 md:mt-4">
                    {facility.description[locale]}
                  </p>

                  {facility.hours && (
                    <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-charcoal-300/30 bg-ivory-50 px-3 py-1.5 text-xs text-charcoal-700">
                      <Clock
                        className="h-3.5 w-3.5 text-brass-600"
                        aria-hidden
                      />
                      <span className="font-medium">{labels.hours}:</span>
                      <span>{facility.hours}</span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function FilterChip({
  label,
  icon: Icon,
  active,
  onClick,
}: {
  label: string;
  icon: LucideIcon;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex h-10 flex-shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors",
        active
          ? "border-cinnamon-500 bg-cinnamon-500 text-ivory-50"
          : "border-charcoal-300/30 bg-ivory-50 text-charcoal-700 hover:border-cinnamon-500 hover:text-cinnamon-700",
      )}
    >
      <Icon className="h-4 w-4" aria-hidden />
      {label}
    </button>
  );
}
