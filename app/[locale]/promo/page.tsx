import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { BadgePercent } from "lucide-react";
import type { Locale } from "@/types";
import { buildMetadata } from "@/lib/seo";
import { EmptyState } from "@/components/ui/empty-state";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale,
    path: "/promo",
    titleId: "Promo & Penawaran",
    titleEn: "Promos & Offers",
    descId:
      "Promo dan penawaran terbatas dari Aliyana Hotel & Resort Temanggung — early bird, weekend escape, paket honeymoon, dan paket keluarga.",
    descEn:
      "Limited-time offers from Aliyana Hotel & Resort Temanggung — early bird, weekend escape, honeymoon package, and family package.",
  });
}

export default async function PromoPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("promo");

  return (
    <>
      <section className="bg-ivory-200/60 py-14 md:py-20">
        <div className="container-content">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-brass-600">
            {t("title")}
          </p>
          <h1 className="font-display text-h1 leading-tight text-charcoal-900">
            {t("title")}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal-700">
            {t("subtitle")}
          </p>
        </div>
      </section>

      <section className="container-content py-16 md:py-24">
        <EmptyState
          icon={BadgePercent}
          size="lg"
          title={t("emptyTitle")}
          description={t("emptyBody")}
          action={{ label: t("emptyCta"), href: "/kamar", variant: "primary" }}
        />
      </section>
    </>
  );
}
