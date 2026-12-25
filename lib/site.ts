// Single source for the primary conversion link. Every "Apply for Membership" button opens the
// application form in Sunday Dinner OS (the events app); public/_redirects sends /join there too.
export const APPLY_HREF = "https://app.sundaydinnerworldwide.com/apply";
export const APPLY_LABEL = "Apply for Membership";
export const APPLY_NOTE = "Membership is by application and approval.";

export const INSTAGRAM_URL = "https://www.instagram.com/sundaydinnermedia/";
export const INSTAGRAM_HANDLE = "@sundaydinnermedia";

// Brand divisions, in navigation order. Studios has its own page; the others are on the home page.
export const DIVISIONS = [
  { name: "Experiences", href: "/#experiences" },
  { name: "Originals", href: "/#originals" },
  { name: "Lifestyle", href: "/#lifestyle" },
  { name: "Studios", href: "/studios" },
];
export const PARTNERSHIPS_HREF = "/partnerships";
export const PARTNER_LABEL = "Become a Brand Partner";

// Nautiq AI is a separate company and owns the Authority Engine sales process. Links carry only
// these fixed placement labels, never anything about the visitor.
export const NAUTIQ_URL = "https://nautiq.ai/";
export const AUTHORITY_ENGINE_LABEL = "Explore the Authority Engine";
export function authorityEngineHref(placement: "studios" | "studios_partnership" | "studios_final_cta") {
  return `${NAUTIQ_URL}?utm_source=sunday_dinner&utm_medium=referral&utm_campaign=authority_engine&utm_content=${placement}`;
}
