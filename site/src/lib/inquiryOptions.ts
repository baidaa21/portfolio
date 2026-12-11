/** Choices on the contact form. Shared by the form (client) and the API (server) so both validate the same list. */
export const projectTypes = [
  "Social Media",
  "Meta / TikTok Ads",
  "Shopify Marketing",
  "FB Monetization",
  "Branding",
  "AI Automation",
  "Something else",
] as const;

export const budgets = ["Under $500", "$500 – $1.5k", "$1.5k – $5k", "$5k+", "Not sure yet"] as const;

export const statuses = ["new", "replied", "won", "archived"] as const;
export type InquiryStatus = (typeof statuses)[number];

export const statusLabel: Record<InquiryStatus, string> = {
  new: "New",
  replied: "Replied",
  won: "Won",
  archived: "Archived",
};
