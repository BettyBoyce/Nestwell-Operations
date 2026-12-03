import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bedsLabel, getSpace, spaces } from "@/content/spaces";
import { included, site } from "@/content/site";
import { SpaceCover, SpaceCard } from "@/components/SpaceCard";
import { CtaBand, JsonLd } from "@/components/Chrome";
import { SpaceBird } from "@/components/Art";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return spaces.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSpace((await params).slug);
  if (!s) return {};
  return {
    title: `${s.name}: Furnished ${s.bedrooms}-Bed ${s.kind} in ${s.neighborhood}`,
    description: `${s.summary} Fully furnished month-to-month rental in ${s.neighborhood}, Salem OR. ${bedsLabel(s)}.`,
    alternates: { canonical: `/spaces/${s.slug}` },
    openGraph: s.photos[0] ? { images: [s.photos[0].src] } : undefined,
  };
}

export default async function SpacePage({ params }: Props) {
  const s = getSpace((await params).slug);
  if (!s) notFound();
  const others = spaces.filter((o) => o.slug !== s.slug).slice(0, 2);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Accommodation",
    name: s.name,
    description: s.summary,
    url: `${site.url}/spaces/${s.slug}`,
    numberOfRooms: s.bedrooms,
    numberOfBathroomsTotal: Math.ceil(s.bathrooms),
    occupancy: { "@type": "QuantitativeValue", maxValue: s.sleeps },
    petsAllowed: s.petsConsidered,
    ...(s.sqft && { floorSize: { "@type": "QuantitativeValue", value: s.sqft, unitCode: "FTK" } }),
    address: { "@type": "PostalAddress", addressLocality: "Salem", addressRegion: "OR", addressCountry: "US" },
    ...(s.photos.length && { image: s.photos.map((p) => `${site.url}${p.src}`) }),
  };

  return (
    <>
      <JsonLd data={ld} />
      <section className="space-hero">
        <div className="wrap">
          <p className="crumbs">
            <Link href="/spaces">Our spaces</Link> / {s.name}
          </p>
          <div className="space-hero__grid">
            <div className="space-hero__cover">
              <SpaceCover space={s} priority seed={3} />
              {s.sample && <span className="tag tag--sample">Sample listing</span>}
            </div>
            <div className="space-hero__info">
              <p className="eyebrow">
                {s.neighborhood} · {s.kind}
              </p>
              <div className="space-hero__title">
                <h1>{s.name}</h1>
                {s.bird && <SpaceBird bird={s.bird} live />}
              </div>
              <p className="space-hero__meta">
                {bedsLabel(s)}
                {s.sqft ? ` · ${s.sqft.toLocaleString()} sq ft` : ""}
              </p>
              <p className="lede">{s.summary}</p>
              <dl className="facts">
                <div>
                  <dt>Monthly</dt>
                  <dd>{s.monthlyFrom ? `From $${s.monthlyFrom.toLocaleString()}` : "Ask for rate"}</dd>
                </div>
                {s.utilities && (
                  <div>
                    <dt>Utilities</dt>
                    <dd>{s.utilities}</dd>
                  </div>
                )}
                {s.deposit !== undefined && (
                  <div>
                    <dt>Deposit</dt>
                    <dd>${s.deposit.toLocaleString()}, refundable</dd>
                  </div>
                )}
                <div>
                  <dt>Availability</dt>
                  <dd>{s.available}</dd>
                </div>
                <div>
                  <dt>Lease</dt>
                  <dd>Month to month</dd>
                </div>
                <div>
                  <dt>Pets</dt>
                  <dd>{s.petsConsidered ? "Case by case" : "Not in this home"}</dd>
                </div>
              </dl>
              {s.utilitiesNote && <p className="facts-note">{s.utilitiesNote}</p>}
              <div className="btn-row">
                <Link href={`/contact?space=${s.slug}`} className="btn">
                  Ask about {s.name}
                </Link>
                {s.furnishedFinder && (
                  <a href={s.furnishedFinder} className="btn btn--ghost" target="_blank" rel="noopener">
                    View on Furnished Finder
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {s.photos.length > 1 && (
        <section className="section section--tight">
          <div className="wrap gallery">
            {s.photos.slice(1).map((p) => (
              <a key={p.src} href={p.src} className="gallery__item" target="_blank" rel="noopener">
                <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 760px) 100vw, (max-width: 1020px) 50vw, 33vw" />
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap two-col">
          <div className="prose">
            <h2>About this home</h2>
            {s.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {s.rooms && (
              <>
                <h3>Beds</h3>
                <ul className="pill-list">
                  {s.rooms.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </>
            )}
            <h3>Highlights</h3>
            <ul className="pill-list">
              {s.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <h3>Nearby</h3>
            <ul className="pill-list pill-list--quiet">
              {s.nearby.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <aside className="card card--list">
            <h2 className="h3">Included with every stay</h2>
            <ul className="checks">
              {included.map((i) => (
                <li key={i.title}>{i.title}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section section--paper2">
          <div className="wrap">
            <div className="section__head">
              <p className="eyebrow">More spaces</p>
              <h2>You might also like</h2>
            </div>
            <div className="space-grid space-grid--two">
              {others.map((o, i) => (
                <SpaceCard key={o.slug} space={o} index={i + 4} />
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
