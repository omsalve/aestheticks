/* Connect page content and enquiry-form options, following "Website FINAL.pdf" §9 (Connect):
   name, company, email, service interest and project brief; optional phone, budget and timeline.
   Service names are the ten categories from the Services copy. Lines marked TBC need sign-off. */

export const SERVICE_INTEREST = [
  "Brand strategy & messaging",
  "Visual identity & brand design",
  "Social media",
  "Shoots & content production",
  "Performance creative & paid campaigns",
  "Websites & digital experiences",
  "Influencer marketing & partnerships",
  "PR & media outreach",
  "Events & brand activations",
  "Founder & personal branding",
  "Not sure yet",
] as const;

/** TBC: ranges. The founders prefer clients who come with an annual marketing budget (interview Q13). */
export const BUDGET_RANGE = [
  "Under ₹1 lakh",
  "₹1 – 3 lakh",
  "₹3 – 5 lakh",
  "₹5 – 10 lakh",
  "₹10 lakh +",
  "Not sure yet",
] as const;

export const TIMELINE = ["As soon as possible", "Within a month", "In 1 – 3 months", "Later than 3 months", "Just exploring"] as const;

export const CONNECT_ROUTES = { form: "/connect", thanks: "/connect/thanks", privacy: "/privacy" } as const;

/** Limits shared by the form (maxLength) and the server action. */
export const LIMITS = { name: 120, company: 160, email: 200, phone: 30, brief: 4000 } as const;
