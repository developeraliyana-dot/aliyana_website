import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { HOTEL } from "@/content/hotel";

export function LocationMap({
  openMapsLabel,
  hoursLabel,
}: {
  openMapsLabel: string;
  hoursLabel: string;
}) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${HOTEL.geo.lat},${HOTEL.geo.lng}`;
  const embedUrl = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED;

  return (
    <div className="grid gap-8 md:grid-cols-2 md:items-stretch">
      <div className="overflow-hidden rounded-lg bg-cinnamon-50 shadow-[var(--shadow-card)]">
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
          />
        ) : (
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full min-h-[360px] flex-col items-center justify-center gap-3 bg-cinnamon-50 text-cinnamon-700 hover:bg-cinnamon-100"
          >
            <MapPin className="h-10 w-10" aria-hidden />
            <span className="text-sm font-medium">{openMapsLabel}</span>
          </a>
        )}
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex gap-3">
          <MapPin className="mt-1 h-5 w-5 flex-shrink-0 text-brass-600" aria-hidden />
          <div>
            <p className="text-sm font-medium text-charcoal-900">{HOTEL.name}</p>
            <p className="mt-1 text-sm leading-relaxed text-charcoal-700">
              {HOTEL.address.full}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Phone className="mt-1 h-5 w-5 flex-shrink-0 text-brass-600" aria-hidden />
          <div>
            <a href={`tel:${HOTEL.phoneRaw}`} className="text-sm font-medium text-charcoal-900 hover:text-cinnamon-500">
              {HOTEL.phone}
            </a>
            <p className="text-xs text-charcoal-500">WhatsApp: {HOTEL.whatsapp}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Clock className="mt-1 h-5 w-5 flex-shrink-0 text-brass-600" aria-hidden />
          <div className="text-sm text-charcoal-700">
            <p>
              <span className="font-medium text-charcoal-900">{hoursLabel}: </span>
              Check-in {HOTEL.ops.checkIn} · Check-out {HOTEL.ops.checkOut}
            </p>
            <p className="text-xs text-charcoal-500">Front desk: {HOTEL.ops.frontDesk}</p>
          </div>
        </div>
        <div className="mt-2 border-t border-charcoal-300/15 pt-4">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-charcoal-700">
            Akses
          </p>
          <ul className="space-y-1.5 text-sm text-charcoal-700">
            {HOTEL.distances.slice(0, 4).map((d) => (
              <li key={d.name} className="flex items-baseline justify-between gap-3">
                <span>{d.name}</span>
                <span className="text-charcoal-500">{d.value}</span>
              </li>
            ))}
          </ul>
        </div>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-cinnamon-500 hover:text-cinnamon-700"
        >
          {openMapsLabel}
          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
        </a>
      </div>
    </div>
  );
}
