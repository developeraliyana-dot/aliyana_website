import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Image from "next/image";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative -mt-16 flex min-h-[90vh] items-end overflow-hidden lg:-mt-20">
      <Image
        src="/images/hero.jpg"
        alt="Aliyana Hotel & Resort dengan kolam dan pemandangan gunung"
        fill
        priority
        sizes="150vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/60 via-charcoal-900/30 to-charcoal-900/85" />

      <div className="container-content relative z-10 pb-20 pt-40 text-ivory-50 md:pb-28 md:pt-48">
        <p className="mb-4 inline-block text-xs font-medium uppercase tracking-[0.22em] text-white">
          {t("tagline")}
        </p>
        <h1 className="max-w-3xl font-display text-h1 leading-[1.05] tracking-tight !text-white">
          {t("title")}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">
          {t("subtitle")}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/reservasi"
            className="rounded-md bg-brass-500 px-7 py-3 text-sm font-medium text-charcoal-900 transition-colors hover:bg-brass-600 hover:text-ivory-50"
          >
            {t("ctaPrimary")}
          </Link>
          <Link
            href="/kamar"
            className="rounded-md border border-ivory-50/70 bg-transparent px-7 py-3 text-sm font-medium text-ivory-50 transition-colors hover:bg-ivory-50/10"
          >
            {t("ctaSecondary")}
          </Link>
        </div>
      </div>
    </section>
  );
}
