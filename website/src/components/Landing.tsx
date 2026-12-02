import Link from "next/link";
import type { ReactNode } from "react";
import { spaces } from "@/content/spaces";
import { SpaceCard } from "./SpaceCard";
import { CtaBand, Faq, JsonLd, faqJsonLd } from "./Chrome";

type Step = { title: string; text: string };

export function Landing({
  eyebrow,
  title,
  lede,
  art,
  tone,
  primaryCta = "Check availability",
  intro,
  steps,
  stepsTitle,
  points,
  pointsTitle,
  aside,
  faqs,
  ctaTitle,
  ctaText,
  inquiryFor,
}: {
  eyebrow: string;
  title: ReactNode;
  lede: string;
  art: ReactNode;
  tone: "indigo" | "sage" | "persimmon";
  primaryCta?: string;
  intro: ReactNode;
  steps: Step[];
  stepsTitle: string;
  points: string[];
  pointsTitle: string;
  aside?: ReactNode;
  faqs: { q: string; a: string }[];
  ctaTitle?: string;
  ctaText?: string;
  inquiryFor: string;
}) {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <section className={`page-hero page-hero--${tone}`}>
        <div className="page-hero__art">{art}</div>
        <div className="wrap page-hero__inner">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lede">{lede}</p>
          <div className="btn-row">
            <Link href={`/contact?for=${inquiryFor}`} className="btn">
              {primaryCta}
            </Link>
            <Link href="/spaces" className="btn btn--ghost">
              See our spaces
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap two-col">
          <div className="prose">{intro}</div>
          <aside className="card card--list">
            <h2 className="h3">{pointsTitle}</h2>
            <ul className="checks">
              {points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {aside}
          </aside>
        </div>
      </section>

      <section className="section section--paper2">
        <div className="wrap">
          <div className="section__head">
            <p className="eyebrow">How it works</p>
            <h2>{stepsTitle}</h2>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="steps__n">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section__head section__head--row">
            <div>
              <p className="eyebrow">Our spaces</p>
              <h2>Furnished homes in Salem</h2>
            </div>
            <Link href="/spaces" className="textlink">
              See all spaces →
            </Link>
          </div>
          <div className="space-grid">
            {spaces.slice(0, 3).map((s, i) => (
              <SpaceCard key={s.slug} space={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper2">
        <div className="wrap faq-wrap">
          <div>
            <p className="eyebrow">Questions</p>
            <h2>Good to know.</h2>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand title={ctaTitle} text={ctaText} />
    </>
  );
}
