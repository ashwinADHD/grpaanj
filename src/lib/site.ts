export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  platform: "facebook" | "twitter" | "instagram" | "linkedin";
}

export const SITE = {
  name: "Aanjaay Group",
  fullName: "Aanjaay Group of Companies",
  tagline: "The Strategist to Win.",
  description:
    "The Strategist to Win. Aanjaay Group of Companies is a legacy-driven " +
    "Indian conglomerate spanning Software Consultancy, SDE & AI/ML, " +
    "Biotechnology, Specialty Pharmaceuticals, Corporate M&A Advisory, " +
    "Exports, Precision Engineering Manufacturing, and Defense Systems.",
  address:
    "No. 3, 2nd Floor, Swaminathan Street, West Mambalam, " +
    "Chennai - 600 033, India.",
  phones: [
    { display: "+91-44-4356 4679", href: "tel:04443564679" },
    { display: "+91-98846 24100", href: "tel:+919884624100" },
  ],
  email: "ceo@aanjaaygroup.com",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    "Aanjaay+Technologies+West+Mambalam+Chennai+600033",
  logo: "/images/logo.png",
  smallLogo: "/images/small-logo.png",
  favicon: "/images/fav.png",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact-us" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/Aanjaay-Group-of-Companies-108260941524706",
    platform: "facebook",
  },
  {
    label: "Twitter",
    href: "http://www.twitter.com/aanjaaygroup",
    platform: "twitter",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/aanjaaygroup/",
    platform: "instagram",
  },
  {
    label: "LinkedIn",
    href: "http://linkedin.com/company/aanjaay-group-of-companies",
    platform: "linkedin",
  },
];
