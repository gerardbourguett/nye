/**
 * SEO Utilities for generating meta tags
 * Includes Open Graph, Twitter Cards, and basic meta tags
 */

export interface SEOConfig {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: "website" | "article";
  twitterCard?: "summary" | "summary_large_image";
  keywords?: string[];
}

const DEFAULT_IMAGE = "/og-image.png"; // We'll create this later
const SITE_NAME = "#2026Live";
const TWITTER_HANDLE = "@2026Live"; // Update with actual handle if available
const BASE_URL = "https://nye.today"; // Update with actual domain

/**
 * Generates complete SEO meta tags for a page
 */
export function generateSEO({
  title,
  description,
  image = DEFAULT_IMAGE,
  url,
  type = "website",
  twitterCard = "summary_large_image",
  keywords = [],
}: SEOConfig) {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const fullUrl = url ? `${BASE_URL}${url}` : BASE_URL;
  const fullImage = image.startsWith("http") ? image : `${BASE_URL}${image}`;

  return [
    // Basic Meta Tags
    { title: fullTitle },
    { name: "description", content: description },
    ...(keywords.length > 0 ? [{ name: "keywords", content: keywords.join(", ") }] : []),

    // Open Graph Meta Tags
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: fullUrl },
    { property: "og:image", content: fullImage },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "en_US" },

    // Twitter Card Meta Tags
    { name: "twitter:card", content: twitterCard },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: fullImage },
    { name: "twitter:site", content: TWITTER_HANDLE },
    { name: "twitter:creator", content: TWITTER_HANDLE },

    // Additional Meta Tags
    { name: "robots", content: "index, follow" },
    { name: "viewport", content: "width=device-width, initial-scale=1.0" },
    { name: "theme-color", content: "#f97316" }, // Orange theme
  ];
}

/**
 * Generates JSON-LD structured data for a page
 */
export function generateWebPageSchema({
  title,
  description,
  url,
  image = DEFAULT_IMAGE,
}: {
  title: string;
  description: string;
  url: string;
  image?: string;
}) {
  const fullImage = image.startsWith("http") ? image : `${BASE_URL}${image}`;

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description: description,
    url: `${BASE_URL}${url}`,
    image: fullImage,
    inLanguage: "en",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: BASE_URL,
    },
  };
}

/**
 * Generates JSON-LD for an Event (useful for New Year countdown)
 */
export function generateEventSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "New Year 2026 Global Countdown",
    description: "Watch the New Year 2026 celebration wave travel around the world in real-time across all time zones.",
    startDate: "2025-12-31T00:00:00Z",
    endDate: "2026-01-01T23:59:59Z",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    location: {
      "@type": "VirtualLocation",
      url: BASE_URL,
    },
    image: `${BASE_URL}${DEFAULT_IMAGE}`,
    organizer: {
      "@type": "Organization",
      name: SITE_NAME,
      url: BASE_URL,
    },
  };
}

/**
 * Generates JSON-LD for a Video (useful for live streams)
 */
export function generateVideoSchema({
  name,
  description,
  thumbnailUrl,
  uploadDate,
  embedUrl,
}: {
  name: string;
  description: string;
  thumbnailUrl: string;
  uploadDate?: string;
  embedUrl?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl,
    uploadDate: uploadDate || new Date().toISOString(),
    ...(embedUrl && { embedUrl }),
  };
}
