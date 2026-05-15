import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/types";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { HOTEL } from "@/content/hotel";
import { buildMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/forms/contact-form";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale,
    path: "/kontak",
    titleId: "Kontak",
    titleEn: "Contact",
    descId:
      "Hubungi Aliyana Hotel & Resort Temanggung — telepon 0293 491543, WhatsApp 0856-4128-5030, atau kirim pesan via formulir kontak.",
    descEn:
      "Contact Aliyana Hotel & Resort Temanggung — phone 0293 491543, WhatsApp 0856-4128-5030, or send a message via the contact form.",
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${HOTEL.geo.lat},${HOTEL.geo.lng}`;
  const whatsappUrl = `https://wa.me/${HOTEL.whatsappRaw}`;
  const embedUrl = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED;

  const ops = [
    { label: t("opsCheckIn"), value: HOTEL.ops.checkIn },
    { label: t("opsCheckOut"), value: HOTEL.ops.checkOut },
    { label: t("opsBreakfast"), value: HOTEL.ops.breakfast },
    { label: t("opsFrontDesk"), value: HOTEL.ops.frontDesk },
  ];

  return (
    <>
      {/* Page header */}
      <section className="bg-ivory-200/60 py-14 md:py-20">
        <div className="container-content">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-brass-600">
            {t("title")}
          </p>
          <h1 className="font-display text-h1 leading-tight text-charcoal-900">
            {t("title")}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal-700 md:text-lg">
            {t("intro")}
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="container-content py-12 md:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Form column — order 2 mobile so quick contact comes first */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="rounded-lg border border-charcoal-300/15 bg-ivory-50 p-6 shadow-[var(--shadow-card)] md:p-8">
              <h2 className="font-display text-h3 leading-tight text-charcoal-900">
                {t("form.title")}
              </h2>
              <p className="mt-2 text-sm text-charcoal-700">
                {t("form.subtitle")}
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>

          {/* Info column */}
          <aside className="order-1 space-y-5 lg:order-2 lg:col-span-5">
            {/* Quick contact card */}
            <div className="rounded-lg border border-charcoal-300/15 bg-ivory-50 p-6 shadow-[var(--shadow-card)]">
              <h2 className="font-display text-lg font-medium text-charcoal-900">
                {t("infoTitle")}
              </h2>

              <ul className="mt-5 space-y-4">
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md bg-cinnamon-50 text-cinnamon-700">
                    <MapPin className="h-4 w-4" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium uppercase tracking-wider text-charcoal-500">
                      {t("address")}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-charcoal-900">
                      {HOTEL.address.full}
                    </p>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-cinnamon-500 hover:text-cinnamon-700"
                    >
                      {t("openMaps")}
                      <ExternalLink className="h-3 w-3" aria-hidden />
                    </a>
                  </div>
                </li>

                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md bg-cinnamon-50 text-cinnamon-700">
                    <Phone className="h-4 w-4" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium uppercase tracking-wider text-charcoal-500">
                      {t("phone")}
                    </p>
                    <a
                      href={`tel:${HOTEL.phoneRaw}`}
                      className="mt-0.5 block text-sm font-medium text-charcoal-900 hover:text-cinnamon-500"
                    >
                      {HOTEL.phone}
                    </a>
                    <p className="text-xs text-charcoal-500">
                      {t("phoneDesc")}
                    </p>
                  </div>
                </li>

                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md bg-sindoro-50 text-sindoro-700">
                    <MessageCircle className="h-4 w-4" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium uppercase tracking-wider text-charcoal-500">
                      {t("whatsapp")}
                    </p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-sm font-medium text-charcoal-900 hover:text-sindoro-700"
                    >
                      {HOTEL.whatsapp}
                    </a>
                    <p className="text-xs text-charcoal-500">
                      {t("whatsappDesc")}
                    </p>
                  </div>
                </li>

                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md bg-brass-50 text-brass-700">
                    <Mail className="h-4 w-4" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium uppercase tracking-wider text-charcoal-500">
                      {t("email")}
                    </p>
                    <a
                      href={`mailto:${HOTEL.emailReservation}`}
                      className="mt-0.5 block break-all text-sm font-medium text-charcoal-900 hover:text-brass-700"
                    >
                      {HOTEL.emailReservation}
                    </a>
                    <p className="text-xs text-charcoal-500">
                      {t("emailDesc")}
                    </p>
                  </div>
                </li>
              </ul>

              {/* Quick action buttons */}
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                <a
                  href={`tel:${HOTEL.phoneRaw}`}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-cinnamon-500 px-4 text-sm font-medium text-cinnamon-500 transition-colors hover:bg-cinnamon-500 hover:text-ivory-50"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  {t("callNow")}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-sindoro-500 px-4 text-sm font-medium text-ivory-50 transition-colors hover:bg-sindoro-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  {t("chatNow")}
                </a>
              </div>
            </div>

            {/* Operating hours card */}
            <div className="rounded-lg border border-charcoal-300/15 bg-ivory-50 p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-brass-600" aria-hidden />
                <h2 className="font-display text-lg font-medium text-charcoal-900">
                  {t("opsTitle")}
                </h2>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-4">
                {ops.map((op) => (
                  <div key={op.label} className="rounded-md bg-ivory-100 p-3">
                    <dt className="text-[11px] font-medium uppercase tracking-wider text-charcoal-500">
                      {op.label}
                    </dt>
                    <dd className="mt-1 font-display text-lg text-cinnamon-700">
                      {op.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Social */}
            <div className="rounded-lg border border-charcoal-300/15 bg-ivory-50 p-6 shadow-[var(--shadow-card)]">
              <h2 className="mb-4 font-display text-lg font-medium text-charcoal-900">
                {t("socialTitle")}
              </h2>
              <div className="flex flex-wrap gap-3">
                <a
                  href={HOTEL.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-charcoal-300/30 px-4 py-2.5 text-sm font-medium text-charcoal-700 transition-colors hover:border-cinnamon-500 hover:text-cinnamon-700"
                >
                  <span>{HOTEL.instagram}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
                <a
                  href={HOTEL.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-charcoal-300/30 px-4 py-2.5 text-sm font-medium text-charcoal-700 transition-colors hover:border-cinnamon-500 hover:text-cinnamon-700"
                >
                  <span>Facebook</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Map */}
      <section className="bg-ivory-200/60 py-12 md:py-16">
        <div className="container-content">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-brass-600">
            {t("address")}
          </p>
          <h2 className="font-display text-h2 leading-tight text-charcoal-900">
            {HOTEL.shortName}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal-700">
            {HOTEL.address.full}
          </p>

          <div className="mt-8 overflow-hidden rounded-lg bg-cinnamon-50 shadow-[var(--shadow-card)]">
            {embedUrl ? (
              <iframe
                src={embedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 360 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Aliyana Hotel & Resort - Map"
                className="aspect-[4/3] sm:aspect-[16/9]"
              />
            ) : (
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex aspect-[4/3] flex-col items-center justify-center gap-3 bg-cinnamon-50 text-cinnamon-700 transition-colors hover:bg-cinnamon-100 sm:aspect-[16/9]"
              >
                <MapPin className="h-12 w-12" aria-hidden />
                <span className="text-sm font-medium">{t("openMaps")}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-cinnamon-500 py-14 text-ivory-50 md:py-20">
        <div className="container-content">
          <div className="grid items-center gap-6 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-8">
              <h2 className="font-display text-h2 leading-tight text-ivory-50">
                {t("ctaTitle")}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ivory-100/80">
                {t("ctaBody")}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:col-span-4 md:flex-col md:items-stretch lg:flex-row">
              <Link
                href="/kamar"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-brass-500 px-6 text-sm font-medium text-charcoal-900 transition-colors hover:bg-brass-600 hover:text-ivory-50"
              >
                {t("ctaPrimary")}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/mice"
                className="inline-flex h-12 items-center justify-center rounded-md border border-ivory-50/40 px-6 text-sm font-medium text-ivory-50 transition-colors hover:bg-ivory-50/10"
              >
                {t("ctaSecondary")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
