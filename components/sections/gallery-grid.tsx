"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  Images,
} from "lucide-react";
import type { Locale } from "@/types";
import {
  type GalleryImage,
  type GalleryCategory,
  galleryCategories,
} from "@/content/gallery";
import { cn } from "@/lib/utils";

type Filter = "all" | GalleryCategory;

interface FilterLabels {
  all: string;
  rooms: string;
  pool: string;
  dining: string;
  event: string;
  exterior: string;
  interior: string;
}

interface LightboxLabels {
  close: string;
  prev: string;
  next: string;
  of: string;
}

export function GalleryGrid({
  images,
  locale,
  filterLabels,
  lightboxLabels,
  emptyLabel,
}: {
  images: GalleryImage[];
  locale: Locale;
  filterLabels: FilterLabels;
  lightboxLabels: LightboxLabels;
  emptyLabel: string;
}) {
  const t = useTranslations("gallery");
  const [active, setActive] = useState<Filter>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const categories = useMemo(() => galleryCategories(images), [images]);

  const filtered = useMemo(() => {
    if (active === "all") return images;
    return images.filter((img) => img.category === active);
  }, [active, images]);

  const close = useCallback(() => setLightbox(null), []);
  const prev = useCallback(() => {
    setLightbox((idx) =>
      idx === null ? null : (idx - 1 + filtered.length) % filtered.length,
    );
  }, [filtered.length]);
  const next = useCallback(() => {
    setLightbox((idx) =>
      idx === null ? null : (idx + 1) % filtered.length,
    );
  }, [filtered.length]);

  // Lightbox keyboard nav + body scroll lock
  useEffect(() => {
    if (lightbox === null) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      document.removeEventListener("keydown", onKey);
    };
  }, [lightbox, close, prev, next]);

  // If filter changes while lightbox is open, close it (avoid stale index)
  useEffect(() => {
    setLightbox(null);
  }, [active]);

  const activeImage = lightbox !== null ? filtered[lightbox] : null;

  return (
    <div>
      {/* Filter chips */}
      <div className="-mx-5 mb-8 overflow-x-auto px-5 md:mx-0 md:overflow-visible md:px-0">
        <div className="flex min-w-max items-center gap-2 md:flex-wrap">
          <Chip
            label={filterLabels.all}
            count={images.length}
            active={active === "all"}
            onClick={() => setActive("all")}
            icon={<Images className="h-3.5 w-3.5" aria-hidden />}
          />
          {categories.map((cat) => {
            const count = images.filter((i) => i.category === cat).length;
            return (
              <Chip
                key={cat}
                label={filterLabels[cat]}
                count={count}
                active={active === cat}
                onClick={() => setActive(cat)}
              />
            );
          })}
        </div>
      </div>

      {/* Result count */}
      <p className="mb-5 text-sm text-charcoal-700">
        {t("imageCount", { count: filtered.length })}
      </p>

      {/* Masonry grid via CSS columns */}
      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-charcoal-300/40 bg-ivory-50 p-10 text-center">
          <p className="text-sm text-charcoal-700">{emptyLabel}</p>
        </div>
      ) : (
        <div className="columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-3">
          {filtered.map((img, idx) => (
            <button
              type="button"
              key={img.id}
              onClick={() => setLightbox(idx)}
              className="group relative mb-4 block w-full overflow-hidden rounded-lg bg-cinnamon-50 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-elevated)] focus-visible:shadow-[var(--shadow-elevated)] sm:mb-5"
              style={{ breakInside: "avoid" }}
              aria-label={img.alt[locale]}
            >
              <div
                className="relative w-full"
                style={{ aspectRatio: img.aspect }}
              >
                <Image
                  src={img.src}
                  alt={img.alt[locale]}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="flex w-full items-end justify-between gap-3 p-4">
                    <p className="line-clamp-2 text-xs leading-snug text-ivory-50 sm:text-sm">
                      {img.alt[locale]}
                    </p>
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-ivory-50/95 text-cinnamon-700">
                      <ZoomIn className="h-4 w-4" aria-hidden />
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {activeImage && lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] flex flex-col bg-charcoal-900/95"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt[locale]}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <p className="text-sm text-ivory-100/80">
              <span className="font-medium text-ivory-50">{lightbox + 1}</span>{" "}
              {lightboxLabels.of} {filtered.length}
            </p>
            <button
              type="button"
              onClick={close}
              aria-label={lightboxLabels.close}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ivory-50 transition-colors hover:bg-ivory-50/10"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          {/* Image area */}
          <div className="relative flex flex-1 items-center justify-center px-2 py-2 sm:px-12 sm:py-4">
            <button
              type="button"
              onClick={prev}
              aria-label={lightboxLabels.prev}
              className="absolute left-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ivory-50/10 text-ivory-50 backdrop-blur transition-colors hover:bg-ivory-50/20 sm:left-4 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
            </button>

            <div
              className="relative w-full max-w-5xl"
              style={{ aspectRatio: activeImage.aspect }}
            >
              <Image
                src={activeImage.src}
                alt={activeImage.alt[locale]}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                priority
                className="object-contain"
              />
            </div>

            <button
              type="button"
              onClick={next}
              aria-label={lightboxLabels.next}
              className="absolute right-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ivory-50/10 text-ivory-50 backdrop-blur transition-colors hover:bg-ivory-50/20 sm:right-4 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
            </button>
          </div>

          {/* Caption */}
          <div className="border-t border-ivory-50/10 px-4 py-3 text-center sm:px-6 sm:py-4">
            <p className="text-sm leading-relaxed text-ivory-100/85">
              {activeImage.alt[locale]}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function Chip({
  label,
  count,
  active,
  onClick,
  icon,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex h-10 flex-shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors",
        active
          ? "border-cinnamon-500 bg-cinnamon-500 text-ivory-50"
          : "border-charcoal-300/30 bg-ivory-50 text-charcoal-700 hover:border-cinnamon-500 hover:text-cinnamon-700",
      )}
    >
      {icon}
      <span>{label}</span>
      <span
        className={cn(
          "rounded-full px-1.5 text-[11px] font-semibold tabular-nums",
          active
            ? "bg-ivory-50/20 text-ivory-50"
            : "bg-charcoal-300/15 text-charcoal-500",
        )}
      >
        {count}
      </span>
    </button>
  );
}
