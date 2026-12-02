/**
 * Everything about the business that appears on the site lives here.
 * Edit this file to change contact info, service area, or what's included.
 */

type SiteInfo = {
  name: string; legalName: string; url: string; tagline: string; description: string;
  phone: string; email: string;
  address: { locality: string; region: string; postalCode: string; country: string };
  geo: { lat: number; lng: number };
  social: Record<string, string>;
  badges: string[]; serviceArea: string[]; petPolicy: string;
};

export const site: SiteInfo = {
  name: "Nestwell Stays",
  legalName: "Nestwell Stays LLC",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.staynestwell.com").replace(/\/$/, ""),
  tagline: "Furnished month-to-month homes in Salem, Oregon",
  description:
    "Fully furnished, fully stocked month-to-month rentals in Salem, Oregon for families displaced by insurance claims (fire, water, smoke, mold) and people relocating to the Willamette Valley. Veteran owned, family operated.",

  // TODO: fill these in. Anything left blank is simply hidden on the site.
  phone: "", // e.g. "(503) 555-1234"
  email: "", // e.g. "stay@staynestwell.com"
  // Shown in Google's business info. A city-only address is fine for a service-area business.
  address: { locality: "Salem", region: "OR", postalCode: "", country: "US" },
  geo: { lat: 44.9429, lng: -123.0351 },

  social: {
    facebook: "",
    instagram: "",
    googleBusiness: "", // your Google Business Profile link
  },

  badges: ["Veteran owned", "Family operated", "Locally managed"],

  serviceArea: [
    "Salem",
    "West Salem",
    "South Salem",
    "Keizer",
    "Turner",
    "Independence",
    "Monmouth",
    "Dallas",
    "Silverton",
    "Stayton",
    "Woodburn",
    "Aumsville",
  ],

  // Shown on the insurance page. Keep it honest: only list what you actually do.
  petPolicy: "Pets are considered case by case. Tell us about yours when you reach out.",
};

/** What comes with every stay. Edit to match your homes exactly. */
export const included: { title: string; detail: string }[] = [
  { title: "Furnished, every room", detail: "Real beds, sofas, dining table, desk space. Bring your suitcase." },
  { title: "Kitchen, fully stocked", detail: "Cookware, dishes, utensils, coffee maker, small appliances and pantry basics." },
  { title: "Linens & towels", detail: "Fresh bedding and bath towels, made up before you arrive." },
  { title: "Utilities & WiFi", detail: "Power, water, garbage and high-speed internet, already set up." },
  { title: "Laundry", detail: "Washer and dryer access, with detergent to get you started." },
  { title: "Blackout curtains", detail: "In every bedroom, for night-shift sleepers and early bedtimes." },
  { title: "Starter essentials", detail: "Toilet paper, soap, cleaning supplies. Nothing to run out for on day one." },
  { title: "A local, real person", detail: "Questions go to our family here in Salem, not a national call center." },
];

export type Audience = {
  slug: string;
  short: string;
  title: string;
  blurb: string;
};

export const audiences: Audience[] = [
  {
    slug: "insurance-housing",
    short: "Insurance housing",
    title: "Displaced by a home insurance claim",
    blurb:
      "Fire, water, smoke, mold or storm damage. A furnished home near your school, work and neighborhood while yours is repaired.",
  },
  {
    slug: "relocating-to-salem",
    short: "Relocating",
    title: "Moving to Salem",
    blurb:
      "New job, house hunting, waiting to close or building. Month-to-month, fully furnished, nothing to sign for a year.",
  },
  {
    slug: "healthcare-professionals",
    short: "Healthcare & corporate",
    title: "Travel nurses, clinicians & professionals",
    blurb:
      "Close to Salem Health and the mid-valley's clinics and offices. Blackout curtains, a real desk and a quiet street.",
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "Do you work with insurance companies and adjusters?",
    a: "Yes. Families displaced by a covered claim are a big part of who we house. We're glad to talk with your adjuster or housing-placement company directly and give them what they need for your Additional Living Expense (ALE / loss of use) coverage.",
  },
  {
    q: "How quickly can we move in?",
    a: "When a home is open, often within a few days. Call or send an inquiry with your dates and we'll tell you what's available right away.",
  },
  {
    q: "What is the minimum stay?",
    a: "Our homes are rented month to month, typically 30 days or more. After that you stay as long as you need, with simple notice when you're ready to go.",
  },
  {
    q: "What do I need to bring?",
    a: "Your clothes and personal things. Furniture, kitchenware, linens, towels, WiFi and utilities are already in place.",
  },
  {
    q: "Are utilities included?",
    a: "Yes. Utilities and high-speed internet are included in the monthly rate, so there are no accounts to open.",
  },
  {
    q: "Can I bring my pet?",
    a: "Pets are considered case by case. Tell us about yours in your inquiry.",
  },
];
