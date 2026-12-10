export interface NavLinkItem {
  name: string;
  href: string;
  hasDropdown?: boolean;
}

export const mainNavLinks: NavLinkItem[] = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Services", href: "/services", hasDropdown: true },
  { name: "Our Partners", href: "/partners" },
  { name: "Contact Us", href: "/contact" },
];
