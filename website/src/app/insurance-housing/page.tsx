import type { Metadata } from "next";
import { featured } from "@/content/spaces";
import { Landing } from "@/components/Landing";
import { SpiralClouds } from "@/components/Art";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Insurance Housing in Salem, OR | Temporary Housing After Fire or Water Damage",
  description:
    "Displaced by a fire, water leak, smoke, mold or storm damage in Salem, Keizer or the mid-valley? Nestwell provides fully furnished month-to-month homes for insurance (ALE / loss of use) claims, and works directly with adjusters and placement companies.",
  alternates: { canonical: "/insurance-housing" },
};

const faqs = [
  {
    q: "Will my insurance pay for this?",
    a: "Most homeowners and renters policies include Additional Living Expense (ALE), also called loss of use or Coverage D, which pays for temporary housing while your home is uninhabitable after a covered loss. Your adjuster confirms your coverage and limits; we're happy to provide whatever paperwork they need.",
  },
  {
    q: "Can you work with my adjuster or housing-placement company?",
    a: "Yes. Send them our way or give us their contact information and we'll coordinate details, rates and lease paperwork with them directly.",
  },
  {
    q: "Repairs keep getting pushed back. What if we need longer?",
    a: "That's normal, and it's why we rent month to month. Stay as long as the repairs take, with simple notice when you're ready to go home.",
  },
  {
    q: "Can we stay near our kids' school?",
    a: "We have homes across Salem and the surrounding area. Tell us your school and work locations and we'll suggest the closest option.",
  },
  { q: "Can we bring our pets?", a: site.petPolicy },
];

export default function InsuranceHousing() {
  return (
    <Landing
      photos={[featured.living, { src: "/photos/good-vibes-bed.jpg", w: 2000, h: 1336, alt: "Calm bedroom with fresh linens, bedside lamps and an embroidered pillow" }]}
      tone="indigo"
      inquiryFor="insurance"
      eyebrow="Insurance housing · Salem, Oregon"
      title={
        <>
          Displaced from your home? <em>We’ll help you land close to it.</em>
        </>
      }
      lede="Fully furnished, fully stocked homes in Salem for families out of their house after a fire, water leak, smoke, mold or storm damage. Month to month, near your schools and work, and set up for real life."
      art={<SpiralClouds seed={8} />}
      primaryCta="Tell us about your claim"
      intro={
        <>
          <h2>A real home while yours is repaired.</h2>
          <p>
            A kitchen fire, a burst pipe, smoke from next door, mold behind the drywall. Whatever happened, you suddenly need somewhere to live for weeks or months, and a hotel room with a mini-fridge doesn’t work for a family.
          </p>
          <p>
            Nestwell homes are fully furnished and fully stocked, so you can cook, do laundry, get the kids to school and go to work like normal while your house is put back together. We’re a local Salem family, so you deal with people who know the area and answer the phone.
          </p>
          <h3>Working with your insurance</h3>
          <p>
            Most homeowners and renters policies include <strong>Additional Living Expense (ALE)</strong> coverage, sometimes called loss of use, for exactly this situation. We work directly with adjusters and housing-placement companies and keep the paperwork simple so you can focus on your family.
          </p>
          <h3>Where we serve</h3>
          <p>Salem and the mid-Willamette Valley, including {site.serviceArea.slice(1).join(", ")}.</p>
        </>
      }
      pointsTitle="What displaced families get"
      points={[
        "Move in fast, often within days",
        "Month-to-month: stay as long as repairs take",
        "Furnished bedrooms, real kitchen, laundry",
        "Linens, towels, kitchenware and essentials ready",
        "Utilities and WiFi included, nothing to set up",
        "We coordinate with your adjuster or placement company",
        "Homes near Salem-Keizer schools",
      ]}
      stepsTitle="From phone call to keys in hand."
      steps={[
        { title: "Reach out", text: "Call or send an inquiry with your household size, school and work areas, and your insurance company or adjuster if you have one." },
        { title: "We match a home", text: "We tell you what's open right away and send details and rates to you or your adjuster for approval." },
        { title: "Move in", text: "Pick up the keys and settle in. Beds are made, the kitchen is stocked, and the WiFi is on." },
        { title: "Go home when it's ready", text: "Stay month to month while repairs happen. Give simple notice when your house is ready." },
      ]}
      faqs={faqs}
      ctaTitle="Out of your home tonight? Start here."
      ctaText="Send us your dates and household size. We'll reply quickly with what's available and coordinate with your adjuster."
    />
  );
}
