import Link from "next/link";
import { audiences, faqs, included, site } from "@/content/site";
import { spaces } from "@/content/spaces";
import Image from "next/image";
import { BambooMist, Hanko, NestingFlicker, PineIslands, Seigaiha } from "@/components/Art";
import { SpaceCard } from "@/components/SpaceCard";
import { CtaBand, Faq, JsonLd, faqJsonLd } from "@/components/Chrome";

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />

      {/* HERO */}
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">Furnished month-to-month homes · Salem, Oregon</p>
            <h1>
              A calm place to land <em>while life gets sorted.</em>
            </h1>
            <p className="lede">
              Fully furnished, fully stocked homes on flexible month-to-month terms, for local families displaced by a home insurance claim and for anyone relocating to the Willamette Valley.
            </p>
            <div className="hero__paths">
              <Link href="/insurance-housing" className="path path--indigo">
                <span className="path__k">Displaced from your home?</span>
                <span className="path__v">Insurance housing →</span>
              </Link>
              <Link href="/relocating-to-salem" className="path path--sage">
                <span className="path__k">Moving to Salem?</span>
                <span className="path__v">Monthly stays →</span>
              </Link>
            </div>
            <ul className="hero__badges">
              {site.badges.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="hero__art">
            <div className="hero__sun" />
            <BambooMist className="hero__mist" seed={21} poles={7} />
            <NestingFlicker className="hero__bird" />
            <Hanko className="hero__hanko" size={52} />
          </div>
        </div>
      </section>

      {/* LOOK INSIDE */}
      <section className="section section--tight">
        <div className="wrap mosaic">
          {[
            ["a", "/photos/fireplace-living.jpg", "Living room with a deep orange sectional, river-resin coffee table, electric fireplace and sliding door to the patio", "(max-width: 760px) 100vw, 45vw"],
            ["b", "/photos/rattan-bedroom.jpg", "Bedroom with a rattan headboard, soft blue linens, an embroidered good vibes pillow and warm bedside lamps", "(max-width: 760px) 50vw, 25vw"],
            ["c", "/photos/bright-bathroom.jpg", "Bright bathroom with a capiz shell mobile in the window and a dark wood vanity", "(max-width: 760px) 50vw, 15vw"],
            ["d", "/photos/amber-glassware.jpg", "Kitchen cabinet stocked with amber glassware, wine glasses, bowls and plates", "(max-width: 760px) 50vw, 25vw"],
            ["e", "/photos/spice-rack.jpg", "Spice rack with paprika, thyme, coriander and a pepper grinder by the stove", "(max-width: 760px) 50vw, 15vw"],
          ].map(([k, src, alt, sizes]) => (
            <figure key={k} className={`mosaic__${k}`}>
              <Image src={src} alt={alt} fill sizes={sizes} className="cover-img" priority={k === "a"} />
            </figure>
          ))}
        </div>
      </section>

      {/* WHO WE HOUSE */}
      <section className="section section--pines">
        <div className="pines-bg" aria-hidden="true">
          <PineIslands seed={12} className="pines-bg__top" />
          <PineIslands seed={29} className="pines-bg__bottom" />
        </div>
        <div className="wrap">
          <div className="section__head">
            <p className="eyebrow">Who we house</p>
            <h2>Homes for the in-between.</h2>
            <p className="section__lede">Not a hotel room. Not a 12-month lease. A real home, ready the day you arrive, for as long as you need it.</p>
          </div>
          <div className="audience-grid">
            {audiences.map((a, i) => (
              <Link key={a.slug} href={`/${a.slug}`} className={`audience audience--${i}`}>
                <div className="audience__body">
                  <p className="eyebrow">{a.short}</p>
                  <h3>{a.title}</h3>
                  <p>{a.blurb}</p>
                  <span className="textlink">Learn more →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* INCLUDED */}
      <section className="section section--paper2">
        <div className="wrap included">
          <div className="included__intro">
            <p className="eyebrow">Fully furnished. Fully stocked.</p>
            <h2>Bring a suitcase. Everything else is here.</h2>
            <p>
              When you’ve just lost the use of your home, or you’re starting fresh in a new city, the last thing you need is a trip to buy sheets and a can opener. We set up every Nestwell home the way we’d want it for our own family.
            </p>
            <figure className="included__photo">
              <Image src="/photos/wave-gallery-wall.jpg" alt="Living room with a walnut cabinet, leather sling chair and a gallery wall around The Great Wave print, open to the kitchen" width={1380} height={2000} sizes="(max-width: 760px) 100vw, 30vw" />
            </figure>
          </div>
          <ol className="included__list">
            {included.map((it, i) => (
              <li key={it.title}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{it.title}</h3>
                  <p>{it.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SPACES */}
      <section className="section">
        <div className="wrap">
          <div className="section__head section__head--row">
            <div>
              <p className="eyebrow">Our spaces</p>
              <h2>Homes across Salem.</h2>
            </div>
            <Link href="/spaces" className="textlink">
              See all spaces →
            </Link>
          </div>
          <div className={`space-grid${spaces.length === 1 ? " space-grid--one" : ""}`}>
            {spaces.slice(0, 3).map((s, i) => (
              <SpaceCard key={s.slug} space={s} index={i} wide={spaces.length === 1} />
            ))}
          </div>
        </div>
      </section>

      {/* LOCAL */}
      <section className="section section--forest">
        <Seigaiha className="forest__waves" cols={24} rows={12} r={22} stroke="rgba(244,238,227,.10)" fill="var(--forest)" />
        <div className="wrap local">
          <div>
            <p className="eyebrow eyebrow--light">Veteran owned · Family operated</p>
            <h2>Local people, not a call center.</h2>
            <p>
              Nestwell is a Salem family business. We clean and stock the homes ourselves, we know the neighborhoods and the school boundaries, and when something needs fixing, it’s us who show up.
            </p>
          </div>
          <ul className="promise">
            <li>Clean, professionally prepared homes</li>
            <li>Flexible month-to-month stays</li>
            <li>Fast, local communication</li>
            <li>Honest pricing, no surprise fees</li>
            <li>Hospitality rooted in service and integrity</li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="wrap faq-wrap">
          <div>
            <p className="eyebrow">Questions</p>
            <h2>Good to know.</h2>
            <p className="section__lede">Don’t see yours? Ask us anything. <Link href="/contact" className="textlink">Get in touch →</Link></p>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
