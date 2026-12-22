/**
 * Legal placeholders — ONE place to replace before publication.
 *
 * Every value below renders on the Privacy Policy and Terms & Conditions pages as a
 * highlighted placeholder. Replace each string with the verified value (and set the
 * matching `*_URL` constants to real links) once the business and its attorney confirm it.
 * Search the codebase for "ATTORNEY REVIEW" to find provisions that still need sign-off.
 */
export const PLACEHOLDER = {
  entityName: "[VERIFIED SIGNAL CREST MEDIA LEGAL ENTITY NAME]",
  contactEmail: "[BUSINESS CONTACT EMAIL]",
  mailingAddress: "[BUSINESS MAILING ADDRESS]",
  governingState: "[GOVERNING STATE]",
  lastUpdated: "[LAST UPDATED DATE]",
  freshwayPrivacyUrl: "[OFFICIAL FRESHWAY PRIVACY POLICY URL]",
  freshwayTermsUrl: "[OFFICIAL FRESHWAY TERMS & CONDITIONS URL]",
  privacyPhone: "[TOLL-FREE PRIVACY REQUEST NUMBER, IF REQUIRED]",
} as const;

/**
 * While true, both legal pages show a "draft pending review" notice.
 * Set to false only after the client and a qualified attorney approve the text.
 */
export const LEGAL_DRAFT = true;

export const LEGAL_ROUTES = {
  privacy: "/privacy-policy",
  terms: "/terms-and-conditions",
} as const;

/**
 * Pre-submission acknowledgment on the loan application's review screen.
 * Rendered from these parts, so the recorded plain text is exactly what the user saw.
 * NOT final legal language — client/attorney approval required.
 */
export const ACKNOWLEDGMENT_PARTS = [
  { text: "By submitting this form, I acknowledge that the information I provide will be transmitted to Freshway Media for processing in accordance with its applicable privacy practices. I have read the Signal Crest Media " },
  { text: "Privacy Policy", href: LEGAL_ROUTES.privacy },
  { text: " and " },
  { text: "Terms & Conditions", href: LEGAL_ROUTES.terms },
  { text: "." },
] as const;

export const ACKNOWLEDGMENT_TEXT = ACKNOWLEDGMENT_PARTS.map((part) => part.text).join("");
