import heroStudioImage from "../Assets/images/hero_studio_cinematography_1798037973510.jpg";
import aboutSuiteImage from "../Assets/images/about_production_suite_1798037974191.jpg";

/**
 * AIMOTION Studio HQ — Centralized Brand & Navigation Constants
 *
 * Replace `LOGO_ASSET_URL` with the path to the original AIMOTION Studio HQ
 * logo file (e.g., "/logo/aimotion-logo.png" placed inside `/public/logo/`).
 * While empty, the BrandLogo component renders a clean temporary monogram.
 */

export const BRAND_NAME = "AIMOTION Studio HQ";
export const BRAND_TAGLINE = "BRING YOUR IDEAS TO LIFE.";
export const LOGO_ASSET_URL = "";

export const PHONE_DISPLAY = "+880 1773-079065";
export const PHONE_TEL_URL = "tel:+8801773079065";

export const WHATSAPP_BASE_URL = "https://wa.me/8801773079065";
export const WHATSAPP_HERO_URL =
  "https://wa.me/8801773079065?text=Hi%20AIMOTION%20Studio%20HQ%2C%20I%27d%20like%20to%20request%20a%20commercial%20video.";
export const WHATSAPP_CONTACT_URL =
  "https://wa.me/8801773079065?text=Hi%20AIMOTION%20Studio%20HQ%2C%20I%27d%20like%20a%20sample%20video%20quote.";

export const STUDIO_MEDIA = {
  heroStudio: "/src/Assets/images/hero_studio_cinematography_1798037973510.jpg",
  aboutSuite: "/src/Assets/images/about_production_suite_1798037974191.jpg",
} as const;

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "work", label: "Work", href: "#work" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "services", label: "Services", href: "#services" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
];
