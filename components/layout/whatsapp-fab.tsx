"use client";

import { useTranslations } from "next-intl";
import { MessageCircle } from "lucide-react";
import { HOTEL } from "@/content/hotel";

export function WhatsappFab() {
  const t = useTranslations("common");
  const url = `https://wa.me/${HOTEL.whatsappRaw}?text=${encodeURIComponent(
    "Halo Aliyana, saya ingin tanya soal reservasi."
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("chatWhatsApp")}
      className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-sindoro-500 text-ivory-50 shadow-[var(--shadow-floating)] transition-transform hover:scale-105 hover:bg-sindoro-700 md:h-16 md:w-16"
    >
      <MessageCircle className="h-6 w-6 md:h-7 md:w-7" aria-hidden />
    </a>
  );
}
