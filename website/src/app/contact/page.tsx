import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/content/site";
import { spaces } from "@/content/spaces";
import { InquiryForm } from "./InquiryForm";
import { Meadowlark, Hanko } from "@/components/Art";

export const metadata: Metadata = {
  title: "Check Availability",
  description: "Ask about a furnished month-to-month home in Salem, Oregon. Insurance housing, relocation, travel nurse and corporate stays. A local person replies quickly.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <section className="section contact">
      <div className="wrap contact__grid">
        <div className="contact__side">
          <p className="eyebrow">Check availability</p>
          <h1>
            Tell us what you need. <em>We’ll take it from here.</em>
          </h1>
          <p className="lede">A real person here in Salem reads every message and replies quickly, usually the same day.</p>
          <ul className="contact__ways">
            {site.phone && (
              <li>
                <span>Call or text</span>
                <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}>{site.phone}</a>
              </li>
            )}
            {site.email && (
              <li>
                <span>Email</span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            )}
            <li>
              <span>Displaced by a claim?</span>
              Include your insurance company and adjuster, and we’ll coordinate with them directly.
            </li>
          </ul>
          <div className="contact__bird">
            <Meadowlark />
            <Hanko size={40} className="contact__hanko" />
          </div>
        </div>
        <div className="card contact__card">
          <Suspense>
            <InquiryForm spaces={spaces.map((s) => ({ slug: s.slug, name: s.name }))} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
