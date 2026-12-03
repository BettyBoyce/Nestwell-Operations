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
  /** Small print under the facts, e.g. a utility cap. */
  utilitiesNote?: string;
  /** Bed layout, one line per bedroom. */
  rooms?: string[];
  /** This home's Furnished Finder listing. */
  furnishedFinder?: string;
  photos: Photo[];
  /** Which illustrated cover to use when there are no photos yet. */
  art: "pine" | "bamboo" | "wave" | "spiral";
  /** The ink-and-wash bird drawn beside the home's name. */
  bird?: "flicker" | "flicker-nest" | "sandpiper" | "meadowlark";
  sample?: boolean;
};

const L = (slug: string, file: string, alt: string, h = 1333): Photo => ({ src: `/spaces/${slug}/${file}.jpg`, w: 2000, h, alt });
const P = (slug: string, file: string, alt: string, w = 1333): Photo => ({ src: `/spaces/${slug}/${file}.jpg`, w, h: 2000, alt });

const f = "the-flicker";
const o = "the-flicker-nest";
const pp = "pipers-perch";
const ml = "the-meadowlark";

export const spaces: Space[] = [
  {
    slug: f,
    bird: "flicker",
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
    bird: "flicker-nest",
    name: "The Flicker Nest",
    neighborhood: "Pringle Creek",
    kind: "Guest cottage",
    bedrooms: 1,
    bathrooms: 1,
    sleeps: 2,
    sqft: 400,
    monthlyFrom: 2275,
    deposit: 500,
    utilities: "Included",
    available: "Available now",
    summary:
      "A bright 400 sq ft mid-century guest cottage above a detached garage in Pringle Creek. One queen bedroom, a full kitchen, laundry and parking for two. Utilities included.",
    description: [
      "The Flicker Nest is a light-filled one-bedroom tucked above a detached garage, so there’s no one above or below you. Green velvet sofa, a leather sling chair, a gallery wall around The Great Wave, and windows full of trees. It’s small, calm and put together with care.",
      "The kitchen is a real one: quartz breakfast bar for two, full-size fridge, dishwasher, microwave, a good coffee maker, spices, and plates, glasses and cookware for actual meals. The smart TV is ready for your streaming accounts, room-darkening shades help you sleep in, and the washer and dryer are tucked behind a curtain with hangers and detergent waiting.",
      "Outside your door is a shared garden with raised beds of herbs and vegetables, a little lavender field and native flowers full of hummingbirds. Pringle Creek’s walking and biking trails start right there, and the neighborhood is dog-friendly. Prismatic Coffee is two blocks away, and the community hall has pool and ping-pong tables, yoga, Essentrics, book clubs and crafting groups.",
    ],
    highlights: [
      "Queen bed + room-darkening shades",
      "400 sq ft, nobody above or below",
      "Utilities & WiFi included",
      "Full kitchen + dishwasher",
      "Washer & dryer",
      "Heating & air conditioning",
      "Smart TV",
      "Parking for 2 vehicles",
      "Housekeeping available",
      "Non-smoking",
    ],
    nearby: [
      "Prismatic Coffee, 2 blocks",
      "Shared garden & lavender field",
      "Pringle Creek trails",
      "~10 min to downtown Salem",
      "Under 10 min to Salem Hospital",
    ],
    rooms: ["Bedroom: queen"],
    petsConsidered: true,
    furnishedFinder: "https://www.furnishedfinder.com/property/384010_1",
    art: "pine",
    photos: [
      L(o, "living-tv", "Sunny living room with a green velvet sofa, leather sling chair, walnut cabinet and a gallery wall around the smart TV"),
      L(o, "living-room", "Living room with a green velvet sofa, mustard pillows and a framed northern flicker print"),
      L(o, "table-setting", "Breakfast bar set for two with terracotta dishes, looking into the sunny living room"),
      L(o, "gallery-wall", "Mid-century living room with a walnut cabinet, leather sling chair and a gallery wall featuring The Great Wave print"),
      L(o, "kitchen", "Kitchen with quartz breakfast bar, two stools, stainless refrigerator and coffee maker"),
      P(o, "breakfast-bar", "Breakfast bar with black stools and floating walnut shelves"),
      L(o, "kitchen-to-living", "Open kitchen looking into the living room and its gallery wall"),
      L(o, "bedroom", "Bedroom with a queen bed, wood headboard, sage linens and a woven lumbar pillow"),
      L(o, "bedroom-window", "Bedroom window with room-darkening curtains and a vintage Venice painting"),
      P(o, "bedroom-nightstand", "Queen bed and wooden nightstand by a tree-filled window"),
      P(o, "bathroom", "Bathroom with shower, dark wood vanity and hexagon floor"),
      P(o, "bathroom-vanity", "Bathroom vanity with green towels and brass butterflies", 1289),
      P(o, "laundry", "Washer and dryer behind linen curtains, with hangers and detergent", 1261),
      L(o, "glassware", "Cabinet of amber glassware, wine glasses and terracotta plates and bowls"),
      P(o, "spices", "Wooden spice tray with paprika, thyme, coriander and a pepper grinder", 1349),
      L(o, "bird-shelf", "Walnut shelf with a bird painting, dried flowers and books", 1298),
      L(o, "window-shelf", "Clerestory window shelf with books, a trailing plant and stained glass", 1302),
      P(o, "stained-glass", "Stained glass suncatcher and two carved wooden birds on the windowsill"),
      L(o, "entry", "Entry with a round wood mirror and key hooks, looking toward the living room", 1354),
      P(o, "shower", "Shower with a yellow-and-white curtain"),
    ],
  },
  {
    slug: pp,
    bird: "sandpiper",
    name: "Piper’s Perch",
    neighborhood: "South Salem",
    kind: "Cottage",
    bedrooms: 1,
    bathrooms: 1,
    sleeps: 2,
    sqft: 468,
    monthlyFrom: 2175,
    deposit: 500,
    utilities: "Included",
    available: "Available now",
    summary:
      "A warm, light-filled 468 sq ft cottage in a quiet Craftsman-style neighborhood in South Salem. One queen bedroom, full-size appliances, in-unit laundry and all utilities included.",
    description: [
      "Piper’s Perch is a newly built cottage with honey-toned wood, big windows and a palette of caramel, rust and forest green. The living room has a velvet sofa under a pair of textured abstract paintings, a corduroy swivel chair, a leather ottoman and a smart TV ready for your streaming accounts.",
      "The kitchen is small but complete: full-size stainless range, fridge, microwave and dishwasher, terrazzo counters with a breakfast bar for two, and dishes, cookware and coffee gear waiting. The bedroom has a queen bed, room-darkening curtains and a washer and dryer tucked behind linen curtains, with an iron and hangers ready. Starter toiletries are in the bathroom.",
      "Outside, it’s a quiet, tree-lined South Salem neighborhood. Parks and nature reserves are a short walk away, as is an award-winning coffee shop, with restaurants and groceries a few minutes further. I-5 is about 5 minutes off, and downtown, the Riverfront Carousel and Bush’s Pasture Park are an easy drive.",
    ],
    highlights: [
      "Queen bed + room-darkening curtains",
      "468 sq ft, newly built",
      "Utilities & WiFi included",
      "Full-size kitchen + dishwasher",
      "In-unit washer & dryer",
      "Heating & air conditioning",
      "Smart TV",
      "Starter toiletries",
      "Pets considered (2 max)",
      "Non-smoking",
    ],
    nearby: [
      "Walk to parks & nature reserves",
      "Award-winning coffee nearby",
      "Restaurants & groceries minutes away",
      "5 min to I-5",
      "Bush’s Pasture Park & downtown",
    ],
    rooms: ["Bedroom: queen"],
    petsConsidered: true,
    furnishedFinder: "https://www.furnishedfinder.com/property/945618_1",
    art: "wave",
    photos: [
      L(pp, "living-room", "Living room with a caramel velvet sofa, two abstract paintings, leather ottoman and the breakfast bar"),
      L(pp, "living-tv", "Living room with a smart TV, walnut media console, corduroy swivel chair and sofa by two tall windows"),
      P(pp, "sofa-art", "Velvet sofa with woven pillows under two textured abstract paintings, beside a floor lamp"),
      L(pp, "kitchen-tv", "Kitchen with walnut cabinets, terrazzo breakfast bar and leather stools, next to the wall-mounted TV"),
      L(pp, "kitchen", "Kitchen with full-size stainless range, microwave and French-door fridge, and a sunburst clock"),
      P(pp, "kitchen-view", "View from the sofa to the kitchen, entry door and bench"),
      P(pp, "place-setting", "Breakfast bar place setting with a leaf-painted bowl and woven placemat"),
      L(pp, "bedroom", "Bedroom with a queen bed, rust checkered quilt, linen pillows and abstract art"),
      P(pp, "bedroom-door", "Looking through the door into the bedroom"),
      P(pp, "laundry", "Washer and dryer behind linen curtains in the bedroom, with an iron and hangers"),
      P(pp, "bathroom", "Bathroom with a walnut vanity, black fixtures and a sage shower curtain"),
    ],
  },
  {
    slug: ml,
    bird: "meadowlark",
    name: "The Meadowlark",
    neighborhood: "Pringle Creek",
    kind: "House",
    bedrooms: 3,
    bathrooms: 2.5,
    sleeps: 6,
    sqft: 1340,
    monthlyFrom: 4150,
    deposit: 500,
    utilities: "Included",
    available: "Available now",
    summary:
      "A sunny 3-bedroom, 2.5-bath corner-lot house in Pringle Creek, wrapped in native gardens and a little lavender field, next to the community garden and its beehives. Utilities included.",
    description: [
      "Named for Oregon’s state bird, The Meadowlark is all honey and mustard yellow, moss green and warm wood. The open living room has an electric fireplace with a smart TV above it, a deep velvet sofa, a pair of mid-century green armchairs by the windows, and a live-edge built-in desk for working from home.",
      "The kitchen has an island with seating for two, stainless appliances, a dishwasher, a large pantry and everything you need to cook: stainless pots and pans, knives, a coffee maker and a mug tree of bee mugs. A half bath is just off the kitchen.",
      "Upstairs are three bedrooms, each with a queen bed, nightstands and room-darkening shades. The owner’s suite has extra closet space and its own bathroom, and the stacked washer and dryer are right on the landing.",
      "Outside, the front patio sits among the flowers, made for morning coffee or an evening glass of wine. Next door is the community garden with its beehives, and Pringle Creek’s trails, gardens and community hall are all a short walk away.",
    ],
    highlights: [
      "3 queen bedrooms",
      "Owner’s suite with private bath",
      "2.5 baths",
      "1,340 sq ft corner lot",
      "Utilities, WiFi & streaming included",
      "Full kitchen, island & large pantry",
      "Washer & dryer",
      "Electric fireplace",
      "Built-in desk",
      "Heating & air conditioning",
      "Front patio + native gardens",
      "Housekeeping available",
    ],
    nearby: [
      "Community garden & beehives next door",
      "Pringle Creek trails & community hall",
      "Prismatic Coffee nearby",
      "~10 min to downtown Salem",
      "Under 10 min to Salem Hospital",
    ],
    utilitiesNote: "Electricity is included up to $200 a month.",
    rooms: ["Owner’s suite: queen + private bath", "Bedroom 2: queen", "Bedroom 3: queen"],
    petsConsidered: false,
    furnishedFinder: "https://www.furnishedfinder.com/property/539588_1",
    art: "spiral",
    photos: [
      L(ml, "fireplace", "Living room with an electric fireplace, TV above, green mid-century armchairs and a teal coffee table"),
      L(ml, "sofa-kitchen", "Velvet sofa with mustard pillows and an orange throw, looking toward the kitchen island"),
      P(ml, "living-from-kitchen", "View from the kitchen island across the living room to the fireplace and armchairs", 1244),
      L(ml, "kitchen-island", "Kitchen with a white quartz island, swirl-print stools, dark cabinets and stainless fridge"),
      L(ml, "kitchen-sink", "Kitchen counter with a coffee maker, wooden canisters and a stainless range"),
      L(ml, "bee-mugs", "Mug tree of bee mugs beside the coffee maker"),
      L(ml, "cookware", "Cabinet stocked with stainless pots and pans"),
      P(ml, "reading-chairs", "Green mid-century armchair with an embroidered pillow beside the window"),
      L(ml, "good-vibes-bed", "Queen bed with a rattan arched headboard, sage linens and a good vibes pillow"),
      L(ml, "mustard-bedroom", "Bedroom with a black iron bed, mustard duvet and a pressed-flower print"),
      L(ml, "rust-bedroom", "Bedroom with a rust duvet, metal bed frame and mid-century nightstand"),
      P(ml, "bath-vanity", "Bathroom vanity with a large mirror and walk-in shower"),
      P(ml, "floral-bath", "Bathroom with a bold floral shower curtain and green rugs"),
      P(ml, "powder-room", "Half bath sink with a pitcher of red flowers and ferns"),
      L(ml, "laundry", "Stacked washer and dryer on the upstairs landing"),
    ],
  },
];

/** A few favorite shots used around the site (home page, landing pages). */
const nest = (file: string) => spaces.find((s) => s.slug === o)!.photos.find((p) => p.src.endsWith(`/${file}.jpg`))!;
export const featured = {
  living: nest("living-room"),
  gallery: nest("gallery-wall"),
  kitchen: nest("kitchen"),
  bedroom: nest("bedroom"),
  kitchenToLiving: nest("kitchen-to-living"),
  bedroomWindow: nest("bedroom-window"),
  stainedGlass: nest("stained-glass"),
};

export function getSpace(slug: string) {
  return spaces.find((s) => s.slug === slug);
}

export function bedsLabel(s: Space) {
  const bd = s.bedrooms === 0 ? "Studio" : `${s.bedrooms} bed`;
  return `${bd} · ${s.bathrooms} bath · sleeps ${s.sleeps}`;
}
