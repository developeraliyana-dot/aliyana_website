import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Tag, ArrowRight } from "lucide-react";
import type { Promo, Locale } from "@/types";
import { Badge } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";

export function PromoCard({
  promo,
  locale,
  validUntilLabel,
  useCodeLabel,
}: {
  promo: Promo;
  locale: Locale;
  validUntilLabel: string;
  useCodeLabel: string;
}) {
  const discountLabel =
    promo.discount?.type === "PERCENT"
      ? `${promo.discount.value}% OFF`
      : promo.discount?.type === "FIXED"
        ? `- ${new Intl.NumberFormat("id-ID").format(promo.discount.value)}`
        : null;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-lg bg-ivory-50 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-elevated)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-cinnamon-50">
        <Image
          src={promo.imageUrl}
          alt={promo.title[locale]}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {discountLabel && (
          <Badge
            variant="promo"
            className="absolute left-4 top-4 px-3 py-1 text-sm"
          >
            {discountLabel}
          </Badge>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-xl font-medium text-charcoal-900">
          {promo.title[locale]}
        </h3>
        <p className="line-clamp-2 text-sm text-charcoal-700">
          {promo.description[locale]}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-charcoal-500">
          <span>
            {validUntilLabel}: {formatDate(promo.validUntil, locale)}
          </span>
          {promo.promoCode && (
            <span className="inline-flex items-center gap-1 rounded-full border border-brass-300 bg-brass-50 px-2 py-0.5 text-brass-700">
              <Tag className="h-3 w-3" aria-hidden />
              {promo.promoCode}
            </span>
          )}
        </div>
        <Link
          href={`/promo/${promo.slug}`}
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-cinnamon-500 hover:text-cinnamon-700"
        >
          {useCodeLabel}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
