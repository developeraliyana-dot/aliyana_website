"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { Testimonial, Locale } from "@/types";
import { cn } from "@/lib/utils";

export function TestimonialCarousel({
  testimonials,
  locale,
}: {
  testimonials: Testimonial[];
  locale: Locale;
}) {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  if (total === 0) return null;
  const current = testimonials[index];

  function prev() {
    setIndex((i) => (i - 1 + total) % total);
  }
  function next() {
    setIndex((i) => (i + 1) % total);
  }

  return (
    <div className="relative mx-auto max-w-3xl">
      <Quote className="mx-auto h-10 w-10 text-brass-500/40" aria-hidden />
      <blockquote className="mt-6 text-center font-display text-2xl leading-relaxed text-charcoal-900 md:text-3xl">
        &ldquo;{current.quote[locale]}&rdquo;
      </blockquote>
      <div className="mt-6 flex flex-col items-center gap-1 text-center">
        <div className="flex items-center gap-0.5" aria-label={`Rating ${current.rating} of 5`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={cn(
                "h-4 w-4",
                i < current.rating ? "fill-brass-500 text-brass-500" : "text-charcoal-300"
              )}
              aria-hidden
            />
          ))}
        </div>
        <p className="mt-2 text-sm font-medium text-charcoal-900">
          {current.guestName}
        </p>
        {current.origin && (
          <p className="text-xs text-charcoal-500">{current.origin}</p>
        )}
      </div>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous testimonial"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal-300/30 text-charcoal-700 transition-colors hover:border-cinnamon-500 hover:text-cinnamon-500"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden />
        </button>
        <div className="flex items-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === index ? "w-6 bg-cinnamon-500" : "w-1.5 bg-charcoal-300/40 hover:bg-cinnamon-500/50"
              )}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next testimonial"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal-300/30 text-charcoal-700 transition-colors hover:border-cinnamon-500 hover:text-cinnamon-500"
        >
          <ChevronRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
