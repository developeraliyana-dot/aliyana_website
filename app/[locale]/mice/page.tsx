import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { CalendarRange } from "lucide-react";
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
    path: "/mice",
    titleId: "MICE & Events",
    titleEn: "MICE & Events",
    descId:
      "Ballroom hingga 240 tamu dengan 3 ruangan modular, paket meeting, dan paket pernikahan di Aliyana Hotel & Resort Temanggung.",
    descEn:
      "Ballroom for up to 240 guests with 3 modular rooms, meeting packages, and wedding packages at Aliyana Hotel & Resort Temanggung.",
  });
}

export default async function MicePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("mice");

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
          icon={CalendarRange}
          size="lg"
          title={t("emptyTitle")}
          description={t("emptyBody")}
          action={{ label: t("emptyCta"), href: "/kontak", variant: "primary" }}
        />
      </section>
    </>
  );
}
