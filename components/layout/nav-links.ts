export type NavLeaf = { key: string; href: string; descKey?: string };
export type NavGroup = { key: string; children: NavLeaf[] };
export type NavItem = NavLeaf | NavGroup;

export const NAV_LINKS: NavItem[] = [
  { key: "home", href: "/" },
  {
    key: "accommodation",
    children: [
      { key: "rooms", href: "/kamar", descKey: "roomsDesc" },
      { key: "facilities", href: "/fasilitas", descKey: "facilitiesDesc" },
      { key: "gallery", href: "/galeri", descKey: "galleryDesc" },
    ],
  },
  {
    key: "eventsOffers",
    children: [
      { key: "mice", href: "/mice", descKey: "miceDesc" },
      { key: "promos", href: "/promo", descKey: "promosDesc" },
    ],
  },
  {
    key: "info",
    children: [
      { key: "about", href: "/tentang", descKey: "aboutDesc" },
      { key: "contact", href: "/kontak", descKey: "contactDesc" },
    ],
  },
];

export function isNavGroup(item: NavItem): item is NavGroup {
  return "children" in item;
}
