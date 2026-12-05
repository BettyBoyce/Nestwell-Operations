# Nestwell Stays brand kit

The look, voice and artwork of Nestwell Stays, pulled from the website so the same brand can be used everywhere: listings, social posts, printed welcome books, signs, email and the operations app.

**Open [`guide.html`](guide.html) in a browser for the visual version of this guide.**

| Folder / file | What's in it |
|---|---|
| `logos/` | Ready-to-use PNGs with transparent backgrounds: horizontal logo, reversed logo (on green), stacked logo, wordmark, nest mark, hanko seal, flicker illustration |
| `artwork/` | Vector (SVG) originals: nest mark, northern flicker, hanko seal, and the four patterns |
| `tokens.css`, `tokens.json` | Colors, fonts and shapes as code, for anyone building something new |
| `guide.html` | Visual brand guide (open in a browser) |
| [`../public/brand/`](../public/brand/README.md) | The original supplied logo files and the operations app icons |

The website (`website/src/app/globals.css` and `website/src/components/Art.tsx`) is the source of truth. If the site's look changes, update this kit to match.

---

## 1. Who we are

**Nestwell Stays** offers fully furnished, fully stocked month-to-month homes in Salem, Oregon. Veteran owned, family operated, locally managed.

We house two groups above all:

- **Families displaced by an insurance claim** (fire, water, smoke, mold). They're stressed and need a calm, real home fast, with someone who will work with their adjuster.
- **People relocating to Salem and the Willamette Valley**, including healthcare professionals and corporate stays.

**The idea behind the brand:** a nest is a home that's built with care and ready when you need it. The look blends three things:

1. **Oregon nature:** forest greens, pine, Pacific mist, native birds.
2. **Japanese craft:** washi paper, sumi ink, woodblock patterns, a hanko seal.
3. **Mid-century warmth:** walnut, mustard and rust, which is how the homes are furnished.

Keep it calm and crafted. A bird theme that's handled lightly, never cute or cartoonish.

## 2. Voice

| We are | We are not |
|---|---|
| Warm, plain-spoken, reassuring | Salesy, hyped, full of exclamation marks |
| Specific: "dishes, linens and a coffee maker are already here" | Vague: "luxury amenities" |
| Local: "a real person in Salem" | Corporate: "our team of hospitality experts" |
| Calm for people in a hard week | Pressuring: "book now before it's gone!" |

**Writing rules**

- Speak to the reader as "you", and say "we" for Nestwell.
- Lead with what someone needs to know: furnished, monthly, utilities included, where it is.
- Use sentence case for headings ("Our spaces", not "Our Spaces").
- Write each home's description fresh. Don't paste the same text you use on Furnished Finder or TurboTenant, because search engines treat copied text as duplicate content.
- Only claim what's true and current: veteran owned, utilities included, pets considered, drive times.
- Keep screening criteria (credit score and so on) on the application, not in marketing copy.

**Taglines and phrases in use**

- *Furnished month-to-month homes in Salem, Oregon*
- *Bring a suitcase. Everything else is here.*
- *Tell us your dates. We'll tell you what's open.*
- *Veteran owned · Family operated · Locally managed*

## 3. Logo

| File | Use it on |
|---|---|
| `logos/logo-horizontal.png` | Light backgrounds (paper, white). The default. |
| `logos/logo-horizontal-reversed.png` | Forest green or dark photos. Comes on its own green panel. |
| `logos/logo-stacked.png` | Square spaces: social profile banners, signs, welcome books |
| `logos/wordmark.png` | When the nest already appears nearby |
| `logos/nest-mark-512.png`, `artwork/nest-mark.svg` | Small spaces: profile pictures, favicons, stickers, the app icon |

**Rules**

- **Clear space:** leave empty space around the logo at least half the height of the nest circle.
- **Minimum size:** the nest mark should be at least 24px on screen or 10mm in print. Below that, use the nest alone.
- **Don't** recolor the nest (it's always copper `#B87333` with cream strands), stretch it, add shadows or outlines, or set the wordmark in another font.
- **Don't** place the dark logo on busy photos. Use the reversed version on a solid green panel instead.

The wordmark is set in **DM Serif Display**. The line beneath it ("STAYS · SALEM, OREGON") is **DM Sans**, uppercase, with wide letter spacing.

## 4. Color

| Swatch | Name | Hex | Use |
|---|---|---|---|
| ![](https://placehold.co/24x24/2f4e3d/2f4e3d.png) | **Forest** (primary) | `#2F4E3D` | Brand color: dark bands, "Monthly stays" panels, reversed logo background |
| ![](https://placehold.co/24x24/233b2e/233b2e.png) | Forest deep | `#233B2E` | Footer, top bar |
| ![](https://placehold.co/24x24/c8553a/c8553a.png) | **Persimmon** (action) | `#C8553A` | Buttons, the hanko seal, the flicker's red. Use it sparingly so it stays the "do this" color. |
| ![](https://placehold.co/24x24/4b6182/4b6182.png) | Indigo | `#4B6182` | Insurance housing, the wave pattern |
| ![](https://placehold.co/24x24/b87333/b87333.png) | Copper | `#B87333` | The nest mark only |
| ![](https://placehold.co/24x24/9fb98a/9fb98a.png) | Sage | `#9FB98A` | Pine-island pattern, soft accents |
| ![](https://placehold.co/24x24/e0b33a/e0b33a.png) | Gold | `#E0B33A` | Tiny highlights only |
| ![](https://placehold.co/24x24/f4eee3/f4eee3.png) | **Paper** | `#F4EEE3` | Page background. Use this warm cream instead of pure white. |
| ![](https://placehold.co/24x24/fbf8f2/fbf8f2.png) | Card | `#FBF8F2` | Cards and form fields |
| ![](https://placehold.co/24x24/1f2b29/1f2b29.png) | **Ink** | `#1F2B29` | Text. Use it instead of pure black. |
| ![](https://placehold.co/24x24/4d5955/4d5955.png) | Ink soft | `#4D5955` | Secondary text |

Soft tints for backgrounds: sage soft `#DFE7D3`, persimmon soft `#F6DCCF`, indigo soft `#DFE4EC`, mist `#D5DDE3`, paper 2 `#EBE3D3`.

**Readable pairings** (contrast ratio, 4.5 or higher passes for normal text):

| Text on background | Ratio | OK for |
|---|---|---|
| Ink on paper | 12.7 | Everything |
| Paper on forest | 8.0 | Everything |
| Ink soft on paper | 6.3 | Body text |
| Card on indigo | 5.9 | Everything |
| Cream on persimmon | 4.1 | Buttons and large text (bold, 18px+) |
| Muted on paper | 3.5 | Large labels only |
| Copper on paper | 3.3 | The nest mark, never text |

**Audience colors:** the site color-codes its three audiences. Indigo for insurance housing, forest green for relocating, persimmon for healthcare and corporate. Keep that pattern in ads and flyers aimed at each group.

## 5. Typography

| Role | Font | Notes |
|---|---|---|
| Headlines, logo, prices | **DM Serif Display** (regular) | Tight line height, slightly negative letter spacing. Never bold, never all caps. |
| Body, buttons, forms | **DM Sans** (400, 500, 700) | 17px body on the web, generous line height (1.6). |
| Small labels ("eyebrows") | DM Sans, uppercase | Small size, wide letter spacing (about 0.14–0.2em), copper or muted color. |

Both fonts are free from Google Fonts: [DM Serif Display](https://fonts.google.com/specimen/DM+Serif+Display), [DM Sans](https://fonts.google.com/specimen/DM+Sans). In Canva, both are available in the font list. Fallbacks: Georgia for the serif, system sans for the body.

## 6. Artwork and motifs

All artwork is drawn in code on the website, and exported here as SVG (scales to any size) and PNG.

| Motif | File | Meaning | Where it's used |
|---|---|---|---|
| **Northern flicker** | `artwork/flicker.svg`, `logos/flicker.png` | Our signature bird: a red-shafted flicker, common across Oregon. Ink outline over a soft watercolor wash. | Home page hero (animated, flying into its nest), contact page, 404 page |
| **Nest mark** | `artwork/nest-mark.svg` | The logo: woven strands in a copper circle | Header, footer, icons |
| **Hanko seal 巣** | `artwork/hanko.svg`, `logos/hanko-512.png` | 巣 (*su*) is Japanese for "nest". A red stamp like an artist's signature seal. | Footer, small sign-offs. One per page at most. |
| **Seigaiha** (wave scales) | `artwork/seigaiha.svg` | Calm, steady waves: good fortune | Insurance housing, borders, wave-themed covers |
| **Pine islands** | `artwork/pine-islands.svg` | Woodblock-style pine clusters | "Who we house" background, forest-themed covers |
| **Bamboo mist** | `artwork/bamboo-mist.svg` | Ink stalks over a persimmon wash | Hero backdrop behind the flicker |
| **Spiral clouds** | `artwork/spiral-clouds.svg` | Rolling cloud spirals | Decorative covers |

**Rules for artwork**

- Use **one** motif per page or section, as a background or border, never several stacked together. Longer pieces (like tenant guides) can rotate motifs from section to section, with a soft paper grain underneath.
- Keep patterns quiet: low opacity, or behind plenty of empty space. They support the photos and text, not compete with them.
- Each home has its own bird, drawn in the same ink-over-wash style as the flicker: a northern flicker on a branch (The Flicker), the flicker in its nest (The Flicker Nest), a spotted sandpiper on a shore stone (Piper's Perch) and a western meadowlark singing on a fence post (The Meadowlark). They sit beside the home's name, still on cards and gently moving on the home's own page. New homes get a new bird drawn the same way. Don't add clip-art birds, cartoon birds or bird emoji.
- Don't put text directly over a busy pattern.

## 7. Photography

Real photos of the homes do the selling.

- **Warm, natural light.** Lamps on, curtains open, a lived-in but tidy look.
- **Show what's included:** stocked cabinets, linens, the coffee maker, the washer and dryer. Guests displaced from home care about these more than anything.
- **Mix wide shots with close details:** a living room, then a spice tray or a mug tree.
- Lead each listing with its best wide living-room or kitchen shot.
- Avoid heavy filters, fisheye lenses, people's faces and anything personal (mail, family photos).
- Export JPEGs at about 2000px wide.

## 8. Naming the homes

Every home is named after a Pacific Northwest bird, with a "nest" or "perch" when it's a smaller unit.

| Home | Bird | Kind |
|---|---|---|
| The Flicker | Northern flicker | 4-bed house, Pringle Creek |
| The Flicker Nest | Northern flicker | Guest cottage, Pringle Creek |
| Piper's Perch | Sandpiper | Cottage, South Salem |
| The Meadowlark | Western meadowlark (Oregon's state bird) | 3-bed house, Pringle Creek |

**Names still free for future homes:** The Junco, The Towhee, The Varied Thrush, The Chickadee, The Wren, The Kingfisher, The Tanager, The Goldfinch, The Heron, The Steller's Jay, The Grosbeak, The Waxwing. Pair a big house with its small sibling the same way as The Flicker and The Flicker Nest.

## 9. Quick reference

```
Primary   Forest     #2F4E3D
Action    Persimmon  #C8553A
Nest      Copper     #B87333
Text      Ink        #1F2B29
Page      Paper      #F4EEE3
Headline  DM Serif Display
Body      DM Sans
```
