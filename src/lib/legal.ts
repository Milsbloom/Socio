// Shared details for the public Terms and Privacy pages.
export const LEGAL = {
  product: "Socio",
  operator: process.env.LEGAL_OPERATOR || "Chanzo Tech",
  website: "https://chanzotech.com",
  updated: "2 December 2026",
};

/** The address shown for privacy and support questions. Set CONTACT_EMAIL in the hosting settings. */
export function contactEmail(): string | undefined {
  return process.env.CONTACT_EMAIL?.trim() || undefined;
}
