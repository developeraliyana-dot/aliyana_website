"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { useTransition } from "react";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function setLocale(target: "id" | "en") {
    if (target === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: target });
    });
  }

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-charcoal-300/30 bg-ivory-50/80 p-0.5 text-xs font-medium",
        isPending && "opacity-60",
        className
      )}
      role="group"
      aria-label="Language"
    >
      {routing.locales.map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => setLocale(loc)}
          aria-current={loc === locale}
          className={cn(
            "rounded-full px-3 py-1 uppercase transition-colors",
            loc === locale
              ? "bg-cinnamon-500 text-ivory-50"
              : "text-charcoal-700 hover:bg-cinnamon-500/10"
          )}
        >
          {loc}
        </button>
      ))}
    </div>
  );
}
