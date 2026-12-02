import Link from "next/link";
import { audiences, faqs, included, site } from "@/content/site";
import { featured, spaces } from "@/content/spaces";
import Image from "next/image";
import { BambooMist, Hanko, NestingFlicker, PineIslands, Seigaiha, SpiralClouds } from "@/components/Art";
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
          <figure className="mosaic__a">
            <Image src={featured.living.src} alt={featured.living.alt} fill sizes="(max-width: 760px) 100vw, 60vw" className="cover-img" />
          </figure>
          <figure className="mosaic__b">
            <Image src={featured.kitchen.src} alt={featured.kitchen.alt} fill sizes="(max-width: 760px) 100vw, 40vw" className="cover-img" />
          </figure>
          <figure className="mosaic__c">
            <Image src="/photos/iron-bed.jpg" alt="Bedroom with an iron bed, mustard duvet and bedside lamps" fill sizes="(max-width: 760px) 50vw, 20vw" className="cover-img" />
          </figure>
          <figure className="mosaic__d">
            <Image src={featured.stainedGlass.src} alt={featured.stainedGlass.alt} fill sizes="(max-width: 760px) 50vw, 20vw" className="cover-img" />
          </figure>
        </div>
      </section>

      {/* WHO WE HOUSE */}
      <section className="section">
        <div className="wrap">
          <div className="section__head">
            <p className="eyebrow">Who we house</p>
            <h2>Homes for the in-between.</h2>
            <p className="section__lede">Not a hotel room. Not a 12-month lease. A real home, ready the day you arrive, for as long as you need it.</p>
          </div>
          <div className="audience-grid">
            {audiences.map((a, i) => (
              <Link key={a.slug} href={`/${a.slug}`} className={`audience audience--${i}`}>
                <div className="audience__art">
                  {i === 0 && <SpiralClouds seed={5} />}
                  {i === 1 && <PineIslands seed={12} />}
                  {i === 2 && <BambooMist seed={33} poles={6} />}
                </div>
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
              <Image src="/photos/stocked-cabinet.jpg" alt="Kitchen cabinet stocked with bowls, plates and mugs" width={1336} height={2000} sizes="(max-width: 760px) 100vw, 30vw" />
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
