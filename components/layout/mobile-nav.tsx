"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import {
  NAV_LINKS,
  isNavGroup,
  type NavLeaf,
  type NavGroup,
} from "./nav-links";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";
import { HOTEL, RESERVATION_WHATSAPP_URL } from "@/content/hotel";

export function MobileNav() {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState<Set<string>>(new Set());
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Auto-expand group containing the active path
  useEffect(() => {
    const next = new Set<string>();
    for (const item of NAV_LINKS) {
      if (
        isNavGroup(item) &&
        item.children.some((c) => pathname.startsWith(c.href))
      ) {
        next.add(item.key);
      }
    }
    setOpenGroups(next);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function toggleGroup(key: string) {
    setOpenGroups((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  function isLeafActive(leaf: NavLeaf) {
    return leaf.href === "/"
      ? pathname === "/"
      : pathname.startsWith(leaf.href);
  }

  function isGroupActive(group: NavGroup) {
    return group.children.some(isLeafActive);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="inline-flex h-10 w-10 items-center justify-center rounded-md text-charcoal-900 hover:bg-charcoal-900/5 lg:hidden"
      >
        <Menu className="h-5 w-5" aria-hidden />
      </button>

      <div
        className={cn(
          "fixed inset-0 z-50 transition-opacity lg:hidden",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
        aria-hidden={!open}
      >
        <div
          className="absolute inset-0 bg-charcoal-900/50"
          onClick={() => setOpen(false)}
        />
        <div
          className={cn(
            "absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col bg-white shadow-[var(--shadow-floating)] transition-transform",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex items-center justify-between border-b border-charcoal-300/20 px-5 py-3">
            <Logo size="sm" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-charcoal-900 hover:bg-charcoal-900/5"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-5 py-5">
            <ul className="space-y-1">
              {NAV_LINKS.map((item) => {
                if (!isNavGroup(item)) {
                  const active = isLeafActive(item);
                  return (
                    <li key={item.key}>
                      <Link
                        href={item.href}
                        className={cn(
                          "block rounded-md px-3 py-3 font-display text-lg",
                          active
                            ? "bg-cinnamon-50 text-cinnamon-700"
                            : "text-charcoal-900 hover:bg-charcoal-900/5",
                        )}
                      >
                        {t(item.key)}
                      </Link>
                    </li>
                  );
                }

                const groupOpen = openGroups.has(item.key);
                const active = isGroupActive(item);

                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      onClick={() => toggleGroup(item.key)}
                      aria-expanded={groupOpen}
                      className={cn(
                        "flex w-full items-center justify-between rounded-md px-3 py-3 font-display text-lg",
                        active
                          ? "text-cinnamon-700"
                          : "text-charcoal-900 hover:bg-charcoal-900/5",
                      )}
                    >
                      <span>{t(item.key)}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 text-charcoal-500 transition-transform",
                          groupOpen && "rotate-180",
                        )}
                        aria-hidden
                      />
                    </button>
                    {groupOpen && (
                      <ul className="mt-1 mb-2 ml-3 space-y-0.5 border-l border-charcoal-300/25 pl-3">
                        {item.children.map((child) => {
                          const childActive = isLeafActive(child);
                          return (
                            <li key={child.key}>
                              <Link
                                href={child.href}
                                className={cn(
                                  "block rounded-md px-3 py-2.5 text-sm",
                                  childActive
                                    ? "bg-cinnamon-50 text-cinnamon-700"
                                    : "text-charcoal-700 hover:bg-charcoal-900/5",
                                )}
                              >
                                <span className="font-medium">
                                  {t(child.key)}
                                </span>
                                {child.descKey && (
                                  <span className="mt-0.5 block text-xs text-charcoal-500">
                                    {t(child.descKey)}
                                  </span>
                                )}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 space-y-3">
              <a
                href={RESERVATION_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-md bg-brass-500 px-4 py-3 text-center text-sm font-medium text-charcoal-900 hover:bg-brass-600 hover:text-ivory-50"
              >
                {t("bookNow")}
              </a>
              <a
                href={`tel:${HOTEL.phoneRaw}`}
                className="flex items-center justify-center gap-2 rounded-md border border-cinnamon-500 px-4 py-3 text-sm font-medium text-cinnamon-500"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {HOTEL.phone}
              </a>
            </div>
          </nav>
          <div className="border-t border-charcoal-300/20 px-5 py-4">
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </>
  );
}
