/**
 * AIMOTION Studio HQ — Centralized Portfolio Video Configuration
 *
 * To connect real commercial videos later, fill in `mp4Url` and `posterUrl`
 * for any entry below. You can use public HTTPS URLs or local files placed in
 * `/public/videos/...` (for example: "/videos/kids-fashion.mp4").
 *
 * Leave URLs empty ("") to display the studio storyboard placeholder frame.
 */

export const SAMPLE_VIDEO_LABEL = "SAMPLE AD / CONCEPT WORK";

export const videos = [
  {
    id: "kids-fashion",
    title: "Kids Fashion",
    category: "Fashion",
    mp4Url: "/videos/kids-fashion.mp4",
    posterUrl: "",
    label: SAMPLE_VIDEO_LABEL,
  },
  {
    id: "clothing-fashion",
    title: "Clothing & Fashion",
    category: "Apparel",
    mp4Url: "/videos/clothing-fashion.mp4",
    posterUrl: "",
    label: SAMPLE_VIDEO_LABEL,
  },
  {
    id: "couple-fashion",
    title: "Couple Fashion Collections",
    category: "Collections",
    mp4Url: "/videos/couple-fashion.mp4",
    posterUrl: "",
    label: SAMPLE_VIDEO_LABEL,
  },
  {
    id: "toys-games",
    title: "Toys & Games",
    category: "Retail",
    mp4Url: "/videos/toys-games.mp4",
    posterUrl: "",
    label: SAMPLE_VIDEO_LABEL,
  },
  {
    id: "beauty-cosmetics",
    title: "Beauty & Cosmetics",
    category: "Beauty",
    mp4Url: "/videos/beauty-cosmetics.mp4",
    posterUrl: "",
    label: SAMPLE_VIDEO_LABEL,
  },
];

export default videos;
