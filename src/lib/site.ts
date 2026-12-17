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
  tagline: "The Strategist to win.",
  description:
    "The Strategist to win. The Aanjaay Group companies is one of the premier business conglomerate of India.",
  address:
    "No.3, 2nd Floor, Swaminathan Street, West Mambalam, Chennai - 600 033, India.",
  phones: [
    { display: "+91-44-4356 4679", href: "tel:04443564679" },
    { display: "+91-98846 24100", href: "tel:+919884624100" },
  ],
  email: "ceo@aanjaaygroup.com",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Aanjaay+Technologies+West+Mambalam+Chennai+600033",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.8862250520606!2d80.21664241482276!3d13.042913390809113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52679767b4f26b%3A0x71fe1f84ec554bf5!2sAanjaay%20Technologies!5e0!3m2!1sen!2sin!4v1625675928863!5m2!1sen!2sin",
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
