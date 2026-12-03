import Link from "next/link";
import { site, audiences } from "@/content/site";
import { NestMark, Seigaiha, Hanko } from "./Art";

const nav = [
  { href: "/spaces", label: "Our Spaces" },
  { href: "/insurance-housing", label: "Insurance Housing" },
  { href: "/relocating-to-salem", label: "Relocating" },
  { href: "/healthcare-professionals", label: "Healthcare & Corporate" },
];

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Nestwell Stays home">
      <NestMark size={38} />
      <span className="logo__text">
        <span className="logo__name">Nestwell</span>
        <span className="logo__sub">Stays · Salem, Oregon</span>
      </span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="wrap topbar__inner">
          <span>{site.badges.join("  ·  ")}</span>
          {site.phone ? <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}>Call {site.phone}</a> : <span>Salem &amp; the mid-Willamette Valley</span>}
        </div>
      </div>
      <div className="wrap header__inner">
        <Logo />
        <nav className="nav" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn--small">
            Check availability
          </Link>
        </nav>
        <details className="menu">
          <summary aria-label="Open menu">
            <span />
            <span />
            <span />
          </summary>
          <div className="menu__panel">
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
            <Link href="/contact" className="btn">
              Check availability
            </Link>
          </div>
        </details>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <Seigaiha className="footer__waves" cols={30} rows={5} r={18} stroke="rgba(244,238,227,.35)" fill="var(--forest)" />
      <div className="wrap footer__grid">
        <div>
          <div className="footer__brand">
            <NestMark size={44} />
            <div>
              <div className="footer__name">Nestwell Stays</div>
              <div className="footer__sub">Furnished month-to-month homes · Salem, Oregon</div>
            </div>
          </div>
          <p className="footer__note">
            Veteran owned and family operated. We live here, we clean here, and we pick up the phone.
          </p>
          <div className="footer__seal">
            <Hanko size={40} />
            <span>
              <b>巣</b> (<i>su</i>) is Japanese for “nest.”
              <br />A place to rest while life gets put back together.
            </span>
          </div>
        </div>
        <div>
          <h3 className="footer__h">Stays</h3>
          <ul>
            <li>
              <Link href="/spaces">Our spaces</Link>
            </li>
            {audiences.map((a) => (
              <li key={a.slug}>
                <Link href={`/${a.slug}`}>{a.short}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="footer__h">Contact</h3>
          <ul>
            {site.phone && (
              <li>
                <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}>{site.phone}</a>
              </li>
            )}
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            )}
            <li>
              <Link href="/contact">Send an inquiry</Link>
            </li>
            <li>Salem, Oregon</li>
          </ul>
        </div>
        <div>
          <h3 className="footer__h">Serving</h3>
          <p className="footer__area">{site.serviceArea.join(" · ")}</p>
        </div>
      </div>
      <div className="wrap footer__legal">
        <span>
          © {new Date().getFullYear()} {site.legalName}
        </span>
        <span>Furnished rentals in Salem, OR · Insurance (ALE) housing · Month-to-month leases</span>
      </div>
    </footer>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function CtaBand({ title, text }: { title?: string; text?: string }) {
  return (
    <section className="cta-band">
      <div className="wrap cta-band__inner">
        <div>
          <p className="eyebrow eyebrow--light">Ready when you are</p>
          <h2>{title ?? "Tell us your dates. We'll tell you what's open."}</h2>
          <p>{text ?? "One short form or a phone call. A real person in Salem gets back to you, usually the same day."}</p>
        </div>
        <div className="cta-band__actions">
          <Link href="/contact" className="btn btn--light">
            Check availability
          </Link>
          {site.phone && (
            <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="btn btn--ghost-light">
              Call {site.phone}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
