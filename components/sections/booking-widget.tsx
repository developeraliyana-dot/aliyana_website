"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { CalendarDays, Users } from "lucide-react";
import { cn, formatDate } from "@/lib/utils";
import { HOTEL } from "@/content/hotel";
import type { Locale } from "@/types";

interface BookingWidgetProps {
  variant?: "floating" | "inline";
  className?: string;
}

function todayIso(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

export function BookingWidget({ variant = "inline", className }: BookingWidgetProps) {
  const t = useTranslations("booking");
  const locale = useLocale() as Locale;
  const [checkIn, setCheckIn] = useState(todayIso(1));
  const [checkOut, setCheckOut] = useState(todayIso(2));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (new Date(checkOut) <= new Date(checkIn)) {
      setError(
        t.has("checkOutInvalid") ? t("checkOutInvalid") : "Check-out must be after check-in"
      );
      return;
    }

    const checkInText = formatDate(checkIn, locale);
    const checkOutText = formatDate(checkOut, locale);

    const message =
      locale === "id"
        ? `Halo Aliyana, saya ingin cek ketersediaan kamar.\n\nCheck-in: ${checkInText}\nCheck-out: ${checkOutText}\nDewasa: ${adults}\nAnak: ${children}\n\n_Message from website aliyana_`
        : `Hello Aliyana, I'd like to check room availability.\n\nCheck-in: ${checkInText}\nCheck-out: ${checkOutText}\nAdults: ${adults}\nChildren: ${children}\n\n_Message from website aliyana_`;

    const url = `https://wa.me/${HOTEL.whatsappRaw}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const wrapperClass = cn(
    "rounded-lg bg-ivory-50 p-5 shadow-[var(--shadow-elevated)] md:p-6",
    variant === "floating" &&
      "relative -mt-16 mx-auto max-w-5xl border border-charcoal-300/10 z-20 md:-mt-20",
    className
  );

  return (
    <form onSubmit={onSubmit} className={wrapperClass} aria-label={t("title")}>
      <div className="grid gap-4 md:grid-cols-[1fr_1fr_1fr_1fr_auto] md:items-end">
        <FieldDate
          icon={<CalendarDays className="h-4 w-4" />}
          label={t("checkIn")}
          id="check-in"
          value={checkIn}
          min={todayIso(0)}
          onChange={(v) => {
            setCheckIn(v);
            if (new Date(checkOut) <= new Date(v)) {
              const next = new Date(v);
              next.setDate(next.getDate() + 1);
              setCheckOut(next.toISOString().slice(0, 10));
            }
          }}
        />
        <FieldDate
          icon={<CalendarDays className="h-4 w-4" />}
          label={t("checkOut")}
          id="check-out"
          value={checkOut}
          min={todayIso(1)}
          onChange={setCheckOut}
        />
        <FieldNumber
          icon={<Users className="h-4 w-4" />}
          label={t("adults")}
          id="adults"
          value={adults}
          min={1}
          max={6}
          onChange={setAdults}
        />
        <FieldNumber
          icon={<Users className="h-4 w-4" />}
          label={t("children")}
          id="children"
          value={children}
          min={0}
          max={6}
          onChange={setChildren}
        />
        <button
          type="submit"
          className="h-11 rounded-md bg-brass-500 px-6 text-sm font-medium text-charcoal-900 transition-colors hover:bg-brass-600 hover:text-ivory-50"
        >
          {t("submit")}
        </button>
      </div>
      {error && (
        <p className="mt-3 text-xs text-terracotta-700">{error}</p>
      )}
    </form>
  );
}

function FieldDate({
  icon,
  label,
  id,
  value,
  onChange,
  min,
}: {
  icon: React.ReactNode;
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  min: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-charcoal-700">
        <span className="text-brass-600">{icon}</span>
        {label}
      </label>
      <input
        id={id}
        type="date"
        value={value}
        min={min}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-md border border-charcoal-300/40 bg-ivory-50 px-3 text-sm text-charcoal-900 focus:border-brass-500 focus:outline-none focus:ring-2 focus:ring-brass-500/30"
      />
    </div>
  );
}

function FieldNumber({
  icon,
  label,
  id,
  value,
  min,
  max,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  id: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-charcoal-700">
        <span className="text-brass-600">{icon}</span>
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-11 w-full rounded-md border border-charcoal-300/40 bg-ivory-50 px-3 text-sm text-charcoal-900 focus:border-brass-500 focus:outline-none focus:ring-2 focus:ring-brass-500/30"
      >
        {Array.from({ length: max - min + 1 }, (_, i) => min + i).map((n) => (
          <option key={n} value={n}>
            {n}
          </option>
        ))}
      </select>
    </div>
  );
}
