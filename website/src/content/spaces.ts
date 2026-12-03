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
  /** Optional extras shown on the listing page when filled in. */
  sqft?: number;
  deposit?: number;
  utilities?: string;
  /** Bed layout, one line per bedroom. */
  rooms?: string[];
  /** This home's Furnished Finder listing. */
  furnishedFinder?: string;
  photos: Photo[];
  /** Which illustrated cover to use when there are no photos yet. */
  art: "pine" | "bamboo" | "wave" | "spiral";
  sample?: boolean;
};

const L = (slug: string, file: string, alt: string, h = 1333): Photo => ({ src: `/spaces/${slug}/${file}.jpg`, w: 2000, h, alt });
const P = (slug: string, file: string, alt: string, w = 1333): Photo => ({ src: `/spaces/${slug}/${file}.jpg`, w, h: 2000, alt });

const f = "the-flicker";
const o = "mid-century-one-bedroom";

export const spaces: Space[] = [
  {
    slug: f,
    name: "The Flicker",
    neighborhood: "Pringle Creek",
    kind: "House",
    bedrooms: 4,
    bathrooms: 3,
    // TODO: confirm. Beds: 2 queens + 3 fulls.
    sleeps: 8,
    sqft: 1840,
    monthlyFrom: 4850,
    deposit: 1000,
    utilities: "Included",
    available: "Available now",
    summary:
      "A 1,840 sq ft mid-century house with four bedrooms and three private baths, in Salem’s sustainability-minded Pringle Creek Community. Utilities included.",
    description: [
      "The Flicker sits in Pringle Creek, a walkable green neighborhood in south Salem built around trails, gardens and a shared community hall. Inside, it’s deep charcoal walls, warm wood floors and mid-century pieces with some personality: a burnt-orange sectional, a river-resin coffee table, a woven three-tier chandelier over a walnut dining table, and an electric fireplace for grey Oregon evenings.",
      "There’s room for a whole household. Four bedrooms with quality sheets and duvets, three private bathrooms stocked with towels, and a kitchen with a quartz island, dishwasher and everything you need to cook real meals: pots and pans, bakeware, knives, a toaster, a blender and a coffee maker. The washer and dryer are full size.",
      "Step out the slider to a shared courtyard deck with a koi pond. Beyond it are miles of walking and biking paths, community gardens, nearby u-pick farms and the neighborhood chickens. The community hall has pool and ping-pong tables, plus weekly yoga, Essentrics, a book club and a crafting group if you want to meet your neighbors.",
      "The living room has a 55-inch TV with Netflix, Apple TV+, Disney+, Max and Fubo already set up. Bedrooms don’t have TVs, but each has a wall mount ready if you bring your own.",
    ],
    highlights: [
      "4 bedrooms, 3 private baths",
      "1,840 sq ft",
      "Utilities & WiFi included",
      "Full kitchen + dishwasher",
      "Washer & dryer",
      "Heating & air conditioning",
      "Electric fireplace",
      "55\" TV with streaming apps",
      "Courtyard deck with koi pond",
      "Housekeeping available",
      "Storage",
    ],
    nearby: [
      "~10 min to downtown Salem",
      "Under 10 min to Salem Hospital",
      "5 min to I-5",
      "Groceries a few minutes away",
      "Pringle Creek trails & gardens",
    ],
    rooms: ["Bedroom 1: queen", "Bedroom 2: queen + full", "Bedroom 3: full", "Bedroom 4: full"],
    petsConsidered: true,
    furnishedFinder: "https://www.furnishedfinder.com/property/427642_1",
    art: "pine",
    photos: [
      L(f, "living-room", "Living room with a burnt-orange sectional and river-resin coffee table, open to the kitchen and dining area"),
      L(f, "fireplace", "Electric fireplace with a wall-mounted TV, swivel chair and geometric curtains"),
      L(f, "open-kitchen", "Open kitchen with a quartz island, two stools and stainless appliances"),
      P(f, "dining-chandelier", "Round walnut dining table with white chairs under a woven three-tier chandelier", 1350),
      L(f, "kitchen-island", "Kitchen with dark wood cabinets, white subway tile and a quartz island"),
      L(f, "kitchen-dining", "Kitchen and dining area with a large abstract painting"),
      L(f, "patio-door", "Fireplace corner and sliding door out to the courtyard deck"),
      L(f, "mustard-bedroom", "Bedroom with a mustard duvet, copper bed frame and woven wall baskets"),
      P(f, "sage-bedroom", "Bedroom with sage linens, an iron bed and bedside lamps"),
      P(f, "bathroom", "Private bathroom with walk-in shower and a botanical print"),
      L(f, "entry-stairs", "Entry hall with a woven-basket console and carpeted stairs"),
      P(f, "hallway", "Hallway with African inlay art and a woven bottle, looking toward the kitchen"),
      P(f, "laundry", "Laundry room with full-size LG washer and dryer"),
      P(f, "dishes", "Kitchen cabinet stocked with plates and bowls above vintage rooster canisters"),
      L(f, "cookware", "Cabinet of pots, pans and lids", 1601),
      L(f, "silverware", "Drawer of silverware in a bamboo organizer"),
    ],
  },
  {
    slug: o,
    // TODO: real name and details come from this home's Furnished Finder listing.
    name: "Mid-Century One-Bedroom",
    neighborhood: "Salem",
    kind: "Apartment",
    bedrooms: 1,
    bathrooms: 1,
    sleeps: 2,
    available: "Ask about dates",
    summary:
      "A bright, mid-century one-bedroom with a full kitchen, in-unit laundry and treetop views. Calm, warm and ready to live in.",
    description: [
      "This home is warm wood, deep green velvet and afternoon light through the trees. It’s furnished the way you’d furnish your own place: a real sofa and reading chair, a gallery wall, a queen bed with soft linens, and a kitchen you’ll actually cook in.",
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
      L(o, "living-room", "Living room with a green velvet sofa, mustard pillows and a framed northern flicker print"),
      L(o, "gallery-wall", "Mid-century living room with a walnut cabinet, leather sling chair and a gallery wall featuring The Great Wave print"),
      L(o, "kitchen", "Kitchen with quartz breakfast bar, two stools, stainless refrigerator and coffee maker"),
      L(o, "bedroom", "Bedroom with a queen bed, wood headboard, sage linens and a woven lumbar pillow"),
      L(o, "kitchen-to-living", "Open kitchen looking into the living room and its gallery wall"),
      L(o, "bedroom-window", "Bedroom window with blackout curtains and a vintage Venice painting"),
      P(o, "breakfast-bar", "Breakfast bar with black stools and floating walnut shelves"),
      L(o, "laundry", "Front-loading washer/dryer tucked behind linen curtains"),
      P(o, "bathroom", "Bathroom with walk-in shower, dark wood vanity and hexagon floor"),
      P(o, "stained-glass", "Stained glass suncatcher and two carved wooden birds on the windowsill"),
      P(o, "bathroom-vanity", "Bathroom vanity with green towels and brass butterflies", 1289),
      L(o, "window-shelf", "Clerestory window shelf with books, a trailing plant and stained glass", 1302),
      L(o, "entry", "Entry with a round wood mirror and key hooks, looking toward the living room", 1354),
      P(o, "shower", "Walk-in shower with a yellow-and-white curtain"),
      L(o, "bird-shelf", "Walnut shelf with a bird painting, dried flowers and books", 1298),
      L(o, "remotes", "Rattan and capiz tray with the air conditioner and TV remotes"),
    ],
  },
];

/** A few favorite shots used around the site (home page, landing pages). */
const oneBed = spaces.find((s) => s.slug === o)!.photos;
export const featured = {
  living: oneBed[0],
  gallery: oneBed[1],
  kitchen: oneBed[2],
  bedroom: oneBed[3],
  kitchenToLiving: oneBed[4],
  bedroomWindow: oneBed[5],
  stainedGlass: oneBed[9],
};

export function getSpace(slug: string) {
  return spaces.find((s) => s.slug === slug);
}

export function bedsLabel(s: Space) {
  const bd = s.bedrooms === 0 ? "Studio" : `${s.bedrooms} bed`;
  return `${bd} · ${s.bathrooms} bath · sleeps ${s.sleeps}`;
}
