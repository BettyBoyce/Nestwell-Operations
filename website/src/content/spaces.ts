/**
 * Your homes. Add, remove or edit entries here and the site updates.
 *
 * Photos: put them in website/public/spaces/<slug>/ (e.g. 1.jpg, 2.jpg ...)
 * and list them in `photos` as "/spaces/<slug>/1.jpg". The first photo is the cover.
 * Wide (landscape) photos, at least 1600px across, look best.
 *
 * IMPORTANT: the entries marked `sample: true` are placeholders so you can see the layout.
 * Replace them with your real homes (or delete them) before going live.
 */

export type Space = {
  slug: string;
  name: string;
  neighborhood: string;
  kind: string; // "House", "Apartment", "Townhome", "Duplex"...
  bedrooms: number;
  bathrooms: number;
  sleeps: number;
  /** Monthly rate in USD. Leave undefined to show "Ask for rate". */
  monthlyFrom?: number;
  available: string; // "Available now", "Available Jan 15", "Currently occupied"
  summary: string;
  description: string[];
  highlights: string[];
  nearby: string[];
  petsConsidered: boolean;
  photos: string[];
  /** Which palette the illustrated cover uses when there are no photos yet. */
  art: "pine" | "bamboo" | "wave" | "spiral";
  sample?: boolean;
};

export const spaces: Space[] = [
  {
    slug: "the-meadowlark",
    name: "The Meadowlark",
    neighborhood: "South Salem",
    kind: "House",
    bedrooms: 3,
    bathrooms: 2,
    sleeps: 6,
    available: "Ask about dates",
    summary: "A quiet single-level home with a fenced yard, close to schools and South Salem shopping.",
    description: [
      "A comfortable single-level home on a quiet street, set up for a family to live normally, not just stay. Cook dinner in a full kitchen, do homework at the dining table, and let the kids play in the fenced backyard.",
      "Close to South Salem schools, groceries and parks, with an easy drive to downtown and I-5.",
    ],
    highlights: ["Fenced backyard", "Single level", "Garage parking", "Washer & dryer", "Dedicated workspace"],
    nearby: ["Grocery within 5 min", "Schools nearby", "Downtown Salem 10 min", "I-5 access 8 min"],
    petsConsidered: true,
    photos: [],
    art: "pine",
    sample: true,
  },
  {
    slug: "the-heron",
    name: "The Heron",
    neighborhood: "West Salem",
    kind: "Townhome",
    bedrooms: 2,
    bathrooms: 1.5,
    sleeps: 4,
    available: "Ask about dates",
    summary: "Two bedrooms near Wallace Marine Park and the river, a short hop across the bridge to downtown.",
    description: [
      "A bright two-bedroom townhome near Wallace Marine Park and the Willamette river trails. Ideal for a couple or small family relocating, or a professional on a long assignment.",
      "Walk to coffee, cross the bridge to downtown in minutes, and come home to a quiet, calm place.",
    ],
    highlights: ["Near river trails", "Blackout curtains", "Fast WiFi + desk", "In-unit laundry"],
    nearby: ["Wallace Marine Park", "Downtown 5 min", "Salem Health 8 min"],
    petsConsidered: false,
    photos: [],
    art: "wave",
    sample: true,
  },
  {
    slug: "the-wren",
    name: "The Wren",
    neighborhood: "Near Salem Health",
    kind: "Apartment",
    bedrooms: 1,
    bathrooms: 1,
    sleeps: 2,
    available: "Ask about dates",
    summary: "A calm one-bedroom minutes from Salem Hospital, made for night-shift sleep.",
    description: [
      "A tidy one-bedroom set up for healthcare professionals and solo travelers: blackout curtains, a real mattress, a desk and a stocked kitchen.",
      "Minutes from Salem Hospital, Willamette University and downtown restaurants.",
    ],
    highlights: ["Blackout curtains", "Walkable", "Off-street parking", "Desk & fast WiFi"],
    nearby: ["Salem Hospital 3 min", "Downtown 5 min", "Bush's Pasture Park"],
    petsConsidered: false,
    photos: [],
    art: "bamboo",
    sample: true,
  },
];

export function getSpace(slug: string) {
  return spaces.find((s) => s.slug === slug);
}

export function bedsLabel(s: Space) {
  const bd = s.bedrooms === 0 ? "Studio" : `${s.bedrooms} bed`;
  return `${bd} · ${s.bathrooms} bath · sleeps ${s.sleeps}`;
}
