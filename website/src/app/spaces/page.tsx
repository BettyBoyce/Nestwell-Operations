import type { Metadata } from "next";
import { spaces } from "@/content/spaces";
import { SpaceCard } from "@/components/SpaceCard";
import { CtaBand } from "@/components/Chrome";
import { PineIslands } from "@/components/Art";

export const metadata: Metadata = {
  title: "Our Spaces: Furnished Homes for Rent in Salem, OR",
  description: "Browse Nestwell's fully furnished, fully stocked month-to-month homes across Salem, Oregon. Utilities, WiFi, linens and kitchen included.",
  alternates: { canonical: "/spaces" },
};

export default function Spaces() {
  return (
    <>
      <section className="page-hero page-hero--sage page-hero--short">
        <div className="page-hero__art">
          <PineIslands seed={17} />
        </div>
        <div className="wrap page-hero__inner">
          <p className="eyebrow">Our spaces</p>
          <h1>
            Furnished homes in Salem, <em>ready when you are.</em>
          </h1>
          <p className="lede">Every home is fully furnished and stocked, with utilities and WiFi included, on a month-to-month lease.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className={`space-grid${spaces.length === 1 ? " space-grid--one" : ""}`}>
            {spaces.map((s, i) => (
              <SpaceCard key={s.slug} space={s} index={i} wide={spaces.length === 1} />
            ))}
          </div>
          <p className="muted center" style={{ marginTop: "2.5rem" }}>
            Availability changes often. If a home shows as occupied, ask anyway. We may have one opening soon.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
