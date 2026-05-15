"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import {
  Search,
  LayoutGrid,
  List,
  SlidersHorizontal,
  X,
  RotateCcw,
} from "lucide-react";
import type { Room, Locale } from "@/types";
import { RoomCard } from "@/components/cards/room-card";
import { RoomListItem } from "@/components/cards/room-list-item";
import { formatIDR, cn } from "@/lib/utils";

type SortKey = "recommended" | "priceAsc" | "priceDesc";
type Layout = "grid" | "list";

interface FilterLabels {
  title: string;
  search: string;
  searchPlaceholder: string;
  type: string;
  priceRange: string;
  minPrice: string;
  maxPrice: string;
  sort: string;
  sortRecommended: string;
  sortPriceAsc: string;
  sortPriceDesc: string;
  reset: string;
  empty: string;
  layoutGrid: string;
  layoutList: string;
  showFilters: string;
  hideFilters: string;
}

interface CardLabels {
  size: string;
  occupancy: string;
  guests: string;
  priceFrom: string;
  perNight: string;
  viewDetail: string;
  bookRoom: string;
  amenities: string;
}

export function RoomsExplorer({
  rooms,
  locale,
  filterLabels,
  cardLabels,
}: {
  rooms: Room[];
  locale: Locale;
  filterLabels: FilterLabels;
  cardLabels: CardLabels;
}) {
  const t = useTranslations("rooms.filters");

  const priceMin = useMemo(
    () => Math.min(...rooms.map((r) => r.priceFrom)),
    [rooms],
  );
  const priceMax = useMemo(
    () => Math.max(...rooms.map((r) => r.priceFrom)),
    [rooms],
  );
  const step = 50000;

  const [search, setSearch] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState(priceMin);
  const [maxPrice, setMaxPrice] = useState(priceMax);
  const [sortBy, setSortBy] = useState<SortKey>("recommended");
  const [layout, setLayout] = useState<Layout>("grid");
  const [showFilters, setShowFilters] = useState(false);
  useEffect(() => {
    if (!showFilters) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowFilters(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      document.removeEventListener("keydown", onKey);
    };
  }, [showFilters]);

  const toggleType = (slug: string) => {
    setSelectedTypes((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
  };

  const resetFilters = () => {
    setSearch("");
    setSelectedTypes([]);
    setMinPrice(priceMin);
    setMaxPrice(priceMax);
    setSortBy("recommended");
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let result = rooms.filter((r) => {
      if (q) {
        const haystack =
          `${r.name[locale]} ${r.shortDescription[locale]} ${r.description[locale]}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (selectedTypes.length > 0 && !selectedTypes.includes(r.slug))
        return false;
      if (r.priceFrom < minPrice || r.priceFrom > maxPrice) return false;
      return true;
    });
    if (sortBy === "priceAsc") {
      result = [...result].sort((a, b) => a.priceFrom - b.priceFrom);
    } else if (sortBy === "priceDesc") {
      result = [...result].sort((a, b) => b.priceFrom - a.priceFrom);
    }
    return result;
  }, [rooms, locale, search, selectedTypes, minPrice, maxPrice, sortBy]);

  const isFiltered =
    search !== "" ||
    selectedTypes.length > 0 ||
    minPrice !== priceMin ||
    maxPrice !== priceMax ||
    sortBy !== "recommended";

  const lowPercent = ((minPrice - priceMin) / (priceMax - priceMin)) * 100;
  const highPercent = ((maxPrice - priceMin) / (priceMax - priceMin)) * 100;

  const filterContent = (
    <>
      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-charcoal-500">
          {filterLabels.type}
        </p>
        <div className="space-y-2">
          {rooms.map((r) => {
            const checked = selectedTypes.includes(r.slug);
            return (
              <label
                key={r.slug}
                className={cn(
                  "flex cursor-pointer items-center gap-2.5 rounded-md border px-3 py-2.5 text-sm transition-colors",
                  checked
                    ? "border-cinnamon-500 bg-cinnamon-50 text-cinnamon-700"
                    : "border-charcoal-300/30 text-charcoal-700 hover:border-cinnamon-300 hover:bg-cinnamon-50/40",
                )}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleType(r.slug)}
                  className="h-4 w-4 rounded border-charcoal-300/50 text-cinnamon-500 accent-cinnamon-500"
                />
                <span className="flex-1">{r.name[locale]}</span>
                <span className="text-xs text-charcoal-500">
                  {formatIDR(r.priceFrom)}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="mt-7">
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-charcoal-500">
          {filterLabels.priceRange}
        </p>
        <div className="mb-3 flex items-center justify-between text-sm">
          <span className="font-medium text-cinnamon-700">
            {formatIDR(minPrice)}
          </span>
          <span className="text-charcoal-500">—</span>
          <span className="font-medium text-cinnamon-700">
            {formatIDR(maxPrice)}
          </span>
        </div>
        <div className="px-1">
          <div className="price-range">
            <div className="price-range__track" />
            <div
              className="price-range__fill"
              style={{
                left: `${lowPercent}%`,
                right: `${100 - highPercent}%`,
              }}
            />
            <input
              type="range"
              min={priceMin}
              max={priceMax}
              step={step}
              value={minPrice}
              onChange={(e) => {
                const v = Number(e.target.value);
                setMinPrice(Math.min(v, maxPrice - step));
              }}
              aria-label={filterLabels.minPrice}
            />
            <input
              type="range"
              min={priceMin}
              max={priceMax}
              step={step}
              value={maxPrice}
              onChange={(e) => {
                const v = Number(e.target.value);
                setMaxPrice(Math.max(v, minPrice + step));
              }}
              aria-label={filterLabels.maxPrice}
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] text-charcoal-500">
            <span>{formatIDR(priceMin)}</span>
            <span>{formatIDR(priceMax)}</span>
          </div>
        </div>
      </div>

      <div className="mt-7">
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-charcoal-500">
          {filterLabels.sort}
        </p>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortKey)}
          className="h-11 w-full rounded-md border border-charcoal-300/40 bg-ivory-50 px-3 text-sm text-charcoal-900 transition-colors focus-visible:border-brass-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass-500/30"
        >
          <option value="recommended">{filterLabels.sortRecommended}</option>
          <option value="priceAsc">{filterLabels.sortPriceAsc}</option>
          <option value="priceDesc">{filterLabels.sortPriceDesc}</option>
        </select>
      </div>
    </>
  );

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Desktop sidebar — hidden on mobile, sticky on lg+ */}
        <aside className="hidden lg:col-span-4 lg:block xl:col-span-3">
          <div className="lg:sticky lg:top-24">
            <div className="rounded-lg border border-charcoal-300/20 bg-ivory-50 p-5 shadow-[var(--shadow-card)]">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display text-lg text-charcoal-900">
                  {filterLabels.title}
                </h3>
                {isFiltered && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-xs font-medium text-cinnamon-500 hover:text-cinnamon-700"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden />
                    {filterLabels.reset}
                  </button>
                )}
              </div>
              {filterContent}
            </div>
          </div>
        </aside>

        {/* Main column */}
        <div className="lg:col-span-8 xl:col-span-9">
          {/* Toolbar */}
          <div className="mb-5 space-y-3">
            {/* Search bar */}
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-500"
                aria-hidden
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={filterLabels.searchPlaceholder}
                aria-label={filterLabels.search}
                className="h-12 w-full rounded-lg border border-charcoal-300/40 bg-ivory-50 pl-11 pr-10 text-sm text-charcoal-900 placeholder:text-charcoal-300 transition-colors focus-visible:border-brass-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass-500/30"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-charcoal-500 transition-colors hover:bg-charcoal-300/20 hover:text-charcoal-900"
                  aria-label="Clear"
                >
                  <X className="h-3.5 w-3.5" aria-hidden />
                </button>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-charcoal-700">
                {t("resultCount", { count: filtered.length })}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowFilters(true)}
                  className="relative inline-flex h-10 items-center gap-2 rounded-md border border-charcoal-300/40 bg-ivory-50 px-3 text-sm font-medium text-charcoal-700 transition-colors hover:border-cinnamon-500 lg:hidden"
                  aria-label={filterLabels.showFilters}
                >
                  <SlidersHorizontal className="h-4 w-4" aria-hidden />
                  <span>{filterLabels.showFilters}</span>
                  {isFiltered && (
                    <span
                      aria-hidden
                      className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-ivory-100 bg-terracotta-500"
                    />
                  )}
                </button>
                <div
                  role="group"
                  aria-label="Layout"
                  className="inline-flex h-10 overflow-hidden rounded-md border border-charcoal-300/40 bg-ivory-50"
                >
                  <button
                    type="button"
                    onClick={() => setLayout("grid")}
                    aria-label={filterLabels.layoutGrid}
                    aria-pressed={layout === "grid"}
                    className={cn(
                      "inline-flex h-full w-10 items-center justify-center transition-colors",
                      layout === "grid"
                        ? "bg-cinnamon-500 text-ivory-50"
                        : "text-charcoal-700 hover:bg-cinnamon-500/10",
                    )}
                  >
                    <LayoutGrid className="h-4 w-4" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayout("list")}
                    aria-label={filterLabels.layoutList}
                    aria-pressed={layout === "list"}
                    className={cn(
                      "inline-flex h-full w-10 items-center justify-center border-l border-charcoal-300/40 transition-colors",
                      layout === "list"
                        ? "bg-cinnamon-500 text-ivory-50"
                        : "text-charcoal-700 hover:bg-cinnamon-500/10",
                    )}
                  >
                    <List className="h-4 w-4" aria-hidden />
                  </button>
                </div>
              </div>
            </div>
            {isFiltered && (
              <div className="flex flex-wrap items-center gap-2 lg:hidden">
                {selectedTypes.map((slug) => {
                  const room = rooms.find((r) => r.slug === slug);
                  if (!room) return null;
                  return (
                    <button
                      key={slug}
                      type="button"
                      onClick={() => toggleType(slug)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-cinnamon-50 px-3 py-1 text-xs font-medium text-cinnamon-700"
                    >
                      {room.name[locale]}
                      <X className="h-3 w-3" aria-hidden />
                    </button>
                  );
                })}
                {(minPrice !== priceMin || maxPrice !== priceMax) && (
                  <button
                    type="button"
                    onClick={() => {
                      setMinPrice(priceMin);
                      setMaxPrice(priceMax);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-cinnamon-50 px-3 py-1 text-xs font-medium text-cinnamon-700"
                  >
                    {formatIDR(minPrice)} – {formatIDR(maxPrice)}
                    <X className="h-3 w-3" aria-hidden />
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs font-medium text-charcoal-500 hover:text-cinnamon-700"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden />
                  {filterLabels.reset}
                </button>
              </div>
            )}
          </div>
          {filtered.length === 0 ? (
            <div className="rounded-lg border border-dashed border-charcoal-300/40 bg-ivory-50 p-8 text-center md:p-10">
              <p className="text-sm text-charcoal-700">{filterLabels.empty}</p>
              {isFiltered && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-cinnamon-500 hover:text-cinnamon-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                  {filterLabels.reset}
                </button>
              )}
            </div>
          ) : layout === "grid" ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
              {filtered.map((room) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  locale={locale}
                  labels={cardLabels}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4 sm:space-y-5">
              {filtered.map((room) => (
                <RoomListItem
                  key={room.id}
                  room={room}
                  locale={locale}
                  labels={cardLabels}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      {showFilters && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={filterLabels.title}
        >
          <button
            type="button"
            onClick={() => setShowFilters(false)}
            aria-label={filterLabels.hideFilters}
            className="animate-backdrop absolute inset-0 bg-charcoal-900/55 backdrop-blur-sm"
          />
          <div className="animate-sheet-up absolute bottom-0 left-0 right-0 flex max-h-[88vh] flex-col rounded-t-2xl bg-ivory-50 shadow-[var(--shadow-floating)]">
            <div className="border-b border-charcoal-300/15">
              <div className="flex justify-center pt-2.5 pb-1">
                <span className="block h-1 w-10 rounded-full bg-charcoal-300/50" />
              </div>
              <div className="flex items-center justify-between px-5 pb-3 pt-1">
                <h3 className="font-display text-lg text-charcoal-900">
                  {filterLabels.title}
                </h3>
                <div className="flex items-center gap-1">
                  {isFiltered && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-cinnamon-500 hover:bg-cinnamon-50 hover:text-cinnamon-700"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden />
                      {filterLabels.reset}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowFilters(false)}
                    aria-label={filterLabels.hideFilters}
                    className="rounded-full p-1.5 text-charcoal-500 transition-colors hover:bg-charcoal-300/20 hover:text-charcoal-900"
                  >
                    <X className="h-5 w-5" aria-hidden />
                  </button>
                </div>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {filterContent}
            </div>
            <div className="border-t border-charcoal-300/15 bg-ivory-50 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
              <button
                type="button"
                onClick={() => setShowFilters(false)}
                className="inline-flex h-12 w-full items-center justify-center rounded-md bg-cinnamon-500 text-sm font-medium text-ivory-50 transition-colors hover:bg-cinnamon-700"
              >
                {t("applyButton", { count: filtered.length })}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
