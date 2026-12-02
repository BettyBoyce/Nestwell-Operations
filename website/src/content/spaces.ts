/**
 * Your homes. Add, remove or edit entries here and the site updates.
 *
 * Photos: put them in website/public/spaces/<slug>/ and list them in `photos`
 * with their pixel width/height (so pages don't jump while loading) and a short
 * description (alt text, read aloud to blind visitors and used by Google Images).
 * The first photo is the cover. Wide (landscape) photos ~2000px across look best.
 */

export type Photo = { src: string; w: number; h: number; alt: string };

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
  photos: Photo[];
  /** Which illustrated cover to use when there are no photos yet. */
  art: "pine" | "bamboo" | "wave" | "spiral";
  sample?: boolean;
};

const L = (slug: string, file: string, alt: string, h = 1333): Photo => ({ src: `/spaces/${slug}/${file}.jpg`, w: 2000, h, alt });
const P = (slug: string, file: string, alt: string, w = 1333): Photo => ({ src: `/spaces/${slug}/${file}.jpg`, w, h: 2000, alt });

const f = "the-flicker";

export const spaces: Space[] = [
  {
    slug: f,
    name: "The Flicker",
    // TODO: confirm neighborhood, bed/bath count, sleeps, pets and nearby places.
    neighborhood: "Salem",
    kind: "Apartment",
    bedrooms: 1,
    bathrooms: 1,
    sleeps: 2,
    available: "Ask about dates",
    summary:
      "A bright, mid-century one-bedroom with a full kitchen, in-unit laundry and treetop views. Calm, warm and ready to live in.",
    description: [
      "Named for the northern flicker print above the sofa, this home is warm wood, deep green velvet and afternoon light through the trees. It’s furnished the way you’d furnish your own place: a real sofa and reading chair, a gallery wall, a queen bed with soft linens, and a kitchen you’ll actually cook in.",
      "The kitchen has stainless appliances, a quartz breakfast bar with seating for two and a good coffee maker. Ductless heating and air keeps every season comfortable, the smart TV is ready for your streaming accounts, and the washer/dryer is right in the unit.",
      "Blackout curtains in the bedroom make it easy to sleep in, whether you work nights or just need rest after a hard week.",
    ],
    highlights: [
      "Queen bed with blackout curtains",
      "Full kitchen + breakfast bar",
      "In-unit washer/dryer",
      "Heating & air conditioning",
      "Smart TV",
      "Keyless entry",
      "Treetop views",
    ],
    nearby: ["Groceries nearby", "Easy access to downtown Salem", "Close to I-5"],
    petsConsidered: false,
    art: "pine",
    photos: [
      L(f, "living-room", "Living room with a green velvet sofa, mustard pillows and a framed northern flicker print"),
      L(f, "gallery-wall", "Mid-century living room with a walnut cabinet, leather sling chair and a gallery wall featuring The Great Wave print"),
      L(f, "kitchen", "Kitchen with quartz breakfast bar, two stools, stainless refrigerator and coffee maker"),
      L(f, "bedroom", "Bedroom with a queen bed, wood headboard, sage linens and a woven lumbar pillow"),
      L(f, "kitchen-to-living", "Open kitchen looking into the living room and its gallery wall"),
      L(f, "bedroom-window", "Bedroom window with blackout curtains and a vintage Venice painting"),
      P(f, "breakfast-bar", "Breakfast bar with black stools and floating walnut shelves"),
      L(f, "laundry", "Front-loading washer/dryer tucked behind linen curtains"),
      P(f, "bathroom", "Bathroom with walk-in shower, dark wood vanity and hexagon floor"),
      P(f, "stained-glass", "Stained glass suncatcher and two carved wooden birds on the windowsill"),
      P(f, "bathroom-vanity", "Bathroom vanity with green towels and brass butterflies", 1289),
      L(f, "window-shelf", "Clerestory window shelf with books, a trailing plant and stained glass", 1302),
      L(f, "entry", "Entry with a round wood mirror and key hooks, looking toward the living room", 1354),
      P(f, "shower", "Walk-in shower with a yellow-and-white curtain"),
      L(f, "bird-shelf", "Walnut shelf with a bird painting, dried flowers and books", 1298),
      L(f, "remotes", "Rattan and capiz tray with the air conditioner and TV remotes"),
    ],
  },
];

/** A few favorite shots used around the site (home page, landing pages). */
export const featured = {
  living: spaces[0].photos[0],
  gallery: spaces[0].photos[1],
  kitchen: spaces[0].photos[2],
  bedroom: spaces[0].photos[3],
  kitchenToLiving: spaces[0].photos[4],
  bedroomWindow: spaces[0].photos[5],
  stainedGlass: spaces[0].photos[9],
};

export function getSpace(slug: string) {
  return spaces.find((s) => s.slug === slug);
}

export function bedsLabel(s: Space) {
  const bd = s.bedrooms === 0 ? "Studio" : `${s.bedrooms} bed`;
  return `${bd} · ${s.bathrooms} bath · sleeps ${s.sleeps}`;
}
