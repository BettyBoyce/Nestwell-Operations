import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header, Footer, JsonLd } from "@/components/Chrome";
import { site } from "@/content/site";

const serif = DM_Serif_Display({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Nestwell Stays | Furnished Month-to-Month & Insurance Housing in Salem, OR",
    template: "%s | Nestwell Stays, Salem OR",
  },
  description: site.description,
  keywords: [
    "insurance housing Salem Oregon",
    "ALE housing Salem",
    "temporary housing after house fire Salem",
    "furnished rentals Salem OR",
    "month to month rentals Salem Oregon",
    "corporate housing Salem",
    "travel nurse housing Salem Health",
    "furnished apartment Keizer",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: site.url,
    title: "Nestwell Stays | Furnished month-to-month homes in Salem, Oregon",
    description: site.description,
  },
  alternates: { canonical: "/" },
  icons: { apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#2F4E3D" };

const business = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: site.name,
  legalName: site.legalName,
  description: site.description,
  url: site.url,
  logo: `${site.url}/nest-mark.png`,
  image: `${site.url}/opengraph-image`,
  ...(site.phone && { telephone: site.phone }),
  ...(site.email && { email: site.email }),
  address: {
    "@type": "PostalAddress",
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    ...(site.address.postalCode && { postalCode: site.address.postalCode }),
    addressCountry: site.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  areaServed: site.serviceArea.map((c) => ({ "@type": "City", name: `${c}, Oregon` })),
  priceRange: "$$",
  sameAs: Object.values(site.social).filter(Boolean),
  knowsAbout: ["Insurance displacement housing", "Additional Living Expense (ALE) housing", "Furnished month-to-month rentals", "Corporate housing", "Travel nurse housing"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <JsonLd data={business} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
