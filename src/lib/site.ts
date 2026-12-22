export const SITE = {
  name: "Signal Crest Media",
  // TODO: replace with the production domain once it is registered.
  url: "https://signalcrestmedia.com",
  description:
    "Signal Crest Media is a US-focused performance marketing and consumer lead generation company connecting consumers with relevant financial and commercial offers.",
} as const;

/** Hardcoded so server components stay static (no `new Date()` during prerender). */
export const COPYRIGHT_YEAR = 2026;

export const HOME_SECTIONS = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "industries", label: "Industries" },
  { id: "media-buying", label: "Media Buying" },
  { id: "lead-generation", label: "Lead Generation" },
  { id: "partnerships", label: "Partnerships" },
  { id: "contact", label: "Contact" },
] as const;
