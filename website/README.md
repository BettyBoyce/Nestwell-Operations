# staynestwell.com — public website

The guest-facing website for Nestwell Stays, replacing the GoHighLevel site. A small Next.js app, deployed on Vercel as its **own project** (separate from the Operations app in the repo root).

## Pages
| URL | Purpose / search target |
|---|---|
| `/` | Home: two paths (insurance housing, relocating), what's included, spaces, FAQ |
| `/insurance-housing` | **Main SEO page**: "insurance housing Salem", "temporary housing after fire/water damage", ALE |
| `/relocating-to-salem` | Furnished month-to-month for people moving to Salem |
| `/healthcare-professionals` | Travel nurses, clinicians, corporate stays |
| `/spaces`, `/spaces/<slug>` | Your homes |
| `/contact` | Inquiry form (sends email and/or posts to your CRM) |

Also built in: `sitemap.xml`, `robots.txt`, Google structured data (LodgingBusiness, FAQ, Accommodation), social share image, and redirects from old GHL paths.

## Editing content (no coding needed beyond text)
- **Business info, phone, email, service area, "what's included", FAQ** → `src/content/site.ts`
- **Homes** → `src/content/spaces.ts`. Photos go in `public/spaces/<slug>/`.
  The three homes there now are **sample listings** (yellow "Sample listing" tag). Replace them with your real homes before launch.

## Look & feel
Washi-paper cream, sumi ink lines, Oregon forest green, pine-island sage, Pacific mist, persimmon/vermilion, indigo, the copper nest and a touch of flicker red.
The bird is a **northern flicker** (the red-shafted form found in Oregon), drawn in a loose ink-and-wash line. On the home page it flies in and settles into a stick nest; visitors who turn off motion just see it resting there. The red seal reads **巣** (*su*, "nest").
Japanese textile motifs (seigaiha waves, pine islands, bamboo mist, spiral clouds) are all drawn in code (`src/components/Art.tsx`), and homes use them as covers until real photos are added.
Fonts: DM Serif Display + DM Sans (the existing brand fonts).

## Deploy on Vercel (one time)
1. Vercel → **Add New → Project** → import this GitHub repo again (a second project is fine).
2. **Root Directory: `website`**. Framework: Next.js (auto-detected).
3. Environment variables (see `.env.example`):
   - `NEXT_PUBLIC_SITE_URL` = `https://www.staynestwell.com`
   - For the form, either **Resend** (`RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, `INQUIRY_FROM_EMAIL`) and/or **`INQUIRY_WEBHOOK_URL`** (e.g. a GoHighLevel "Inbound Webhook" workflow trigger, so leads still land in your CRM).
4. Deploy, check the `*.vercel.app` preview, then **Settings → Domains → add `www.staynestwell.com` and `staynestwell.com`** and update DNS where the domain is registered (Vercel shows the exact records). Remove the domain from GHL at the same time.
5. After launch: add the site to **Google Search Console**, submit `https://www.staynestwell.com/sitemap.xml`, and put the website link on your **Google Business Profile**. For local "insurance housing Salem" searches, the Business Profile plus reviews matters as much as the site itself.

## Local development
```bash
cd website
npm install
npm run dev   # http://localhost:3100
```
