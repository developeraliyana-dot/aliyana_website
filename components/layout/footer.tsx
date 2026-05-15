import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "./logo";
import { NAV_LINKS, isNavGroup, type NavLeaf } from "./nav-links";
import { HOTEL } from "@/content/hotel";
// import { Instagram, Facebook, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  const tNav = useTranslations("nav");
  const tFooter = useTranslations("footer");

  const flatLinks: NavLeaf[] = NAV_LINKS.flatMap((item) =>
    isNavGroup(item) ? item.children : [item],
  );

  return (
    <footer className="border-t border-charcoal-300/15 bg-charcoal-900 text-ivory-100">
      <div className="container-content py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory-100/70">
              {tFooter("tagline")}
            </p>
            {/* <div className="mt-5 flex gap-3">
              <a
                href={HOTEL.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory-100/20 text-ivory-100 transition-colors hover:border-brass-300 hover:text-brass-300"
              >
                <Instagram className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={HOTEL.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory-100/20 text-ivory-100 transition-colors hover:border-brass-300 hover:text-brass-300"
              >
                <Facebook className="h-4 w-4" aria-hidden />
              </a>
            </div> */}
          </div>

          <div className="md:col-span-3">
            <h3 className="mb-4 font-display text-base font-medium text-ivory-50">
              {tFooter("quickLinks")}
            </h3>
            <ul className="space-y-2 text-sm">
              {flatLinks.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-ivory-100/70 transition-colors hover:text-brass-300"
                  >
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* <div className="md:col-span-5">
            <h3 className="mb-4 font-display text-base font-medium text-ivory-50">
              {tFooter("contact")}
            </h3>
            <ul className="space-y-3 text-sm text-ivory-100/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-brass-300" aria-hidden />
                <span className="leading-relaxed">{HOTEL.address.full}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-brass-300" aria-hidden />
                <a href={`tel:${HOTEL.phoneRaw}`} className="hover:text-brass-300">
                  {HOTEL.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-brass-300" aria-hidden />
                <a
                  href={`mailto:${HOTEL.emailReservation}`}
                  className="hover:text-brass-300"
                >
                  {HOTEL.emailReservation}
                </a>
              </li>
            </ul>
          </div> */}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-ivory-100/10 pt-6 text-xs text-ivory-100/60 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {HOTEL.name}. {tFooter("rights")}.
          </p>
          <div className="flex gap-5">
            <Link href="/kontak" className="hover:text-brass-300">
              {tFooter("privacy")}
            </Link>
            <Link href="/kontak" className="hover:text-brass-300">
              {tFooter("terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
