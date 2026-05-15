"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { NAV_LINKS, isNavGroup, type NavGroup, type NavLeaf } from "./nav-links";
import { Logo } from "./logo";
import { LanguageSwitcher } from "./language-switcher";
import { MobileNav } from "./mobile-nav";
import { cn } from "@/lib/utils";
import { RESERVATION_WHATSAPP_URL } from "@/content/hotel";

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const isHome = pathname === "/";

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 30);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    if (!openMenu) return;
    function onClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenMenu(null);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  const transparent = isHome && !scrolled;

  function isLeafActive(leaf: NavLeaf) {
    return leaf.href === "/"
      ? pathname === "/"
      : pathname.startsWith(leaf.href);
  }

  function isGroupActive(group: NavGroup) {
    return group.children.some(isLeafActive);
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all",
        transparent
          ? "bg-transparent"
          : "border-b border-charcoal-300/15 bg-ivory-50/95 backdrop-blur",
      )}
    >
      <div className="container-content flex h-16 items-center justify-between gap-4 lg:h-20">
        <Logo variant={transparent ? "light" : "dark"} />

        <nav
          ref={navRef}
          className="hidden lg:block"
          aria-label="Primary"
        >
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              if (!isNavGroup(item)) {
                const active = isLeafActive(item);
                return (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      className={cn(
                        "inline-flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
                        transparent
                          ? "text-ivory-50 hover:text-brass-300"
                          : "text-charcoal-700 hover:text-cinnamon-500",
                        active &&
                          (transparent
                            ? "text-brass-300"
                            : "text-cinnamon-500"),
                      )}
                    >
                      {t(item.key)}
                    </Link>
                  </li>
                );
              }

              const active = isGroupActive(item);
              const open = openMenu === item.key;

              return (
                <li
                  key={item.key}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.key)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMenu((prev) => (prev === item.key ? null : item.key))
                    }
                    aria-expanded={open}
                    aria-haspopup="menu"
                    className={cn(
                      "inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      transparent
                        ? "text-ivory-50 hover:text-brass-300"
                        : "text-charcoal-700 hover:text-cinnamon-500",
                      active &&
                        (transparent
                          ? "text-brass-300"
                          : "text-cinnamon-500"),
                    )}
                  >
                    {t(item.key)}
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform",
                        open && "rotate-180",
                      )}
                      aria-hidden
                    />
                  </button>

                  {open && (
                    <div className="absolute left-0 top-full z-50 pt-2">
                      <div
                        role="menu"
                        className="min-w-[280px] overflow-hidden rounded-lg border border-charcoal-300/20 bg-ivory-50 p-2 shadow-[var(--shadow-floating)]"
                      >
                        <ul className="space-y-1">
                          {item.children.map((child) => {
                            const childActive = isLeafActive(child);
                            return (
                              <li key={child.key} role="none">
                                <Link
                                  role="menuitem"
                                  href={child.href}
                                  className={cn(
                                    "block rounded-md px-3 py-2.5 transition-colors",
                                    childActive
                                      ? "bg-cinnamon-50 text-cinnamon-700"
                                      : "text-charcoal-900 hover:bg-cinnamon-50/60 hover:text-cinnamon-700",
                                  )}
                                >
                                  <p className="text-sm font-medium">
                                    {t(child.key)}
                                  </p>
                                  {child.descKey && (
                                    <p className="mt-0.5 text-xs text-charcoal-500">
                                      {t(child.descKey)}
                                    </p>
                                  )}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <a
            href={RESERVATION_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-md bg-brass-500 px-5 py-2.5 text-sm font-medium text-charcoal-900 transition-colors hover:bg-brass-600 hover:text-ivory-50 lg:inline-flex"
          >
            {t("bookNow")}
          </a>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
