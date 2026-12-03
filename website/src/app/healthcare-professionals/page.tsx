import type { Metadata } from "next";
import { featured } from "@/content/spaces";
import { Landing } from "@/components/Landing";
import { BambooMist } from "@/components/Art";

export const metadata: Metadata = {
  title: "Travel Nurse & Corporate Housing in Salem, OR",
  description:
    "Furnished month-to-month housing near Salem Health for travel nurses, physicians, therapists and corporate professionals. Blackout curtains, fast WiFi, utilities included.",
  alternates: { canonical: "/healthcare-professionals" },
};

const faqs = [
  {
    q: "How close are you to Salem Hospital?",
    a: "Several of our homes are just minutes from Salem Health's main campus and an easy drive to clinics across the mid-valley. Tell us your facility and we'll suggest the closest home.",
  },
  {
    q: "Do your stays line up with 13-week contracts?",
    a: "Yes. Month-to-month terms fit travel contracts, and extensions are easy if your assignment gets extended.",
  },
  {
    q: "Can my company pay directly?",
    a: "Yes. We can invoice your employer, agency or relocation company. Just let us know in your inquiry.",
  },
];

export default function Healthcare() {
  return (
    <Landing
      photos={[featured.bedroomWindow, featured.kitchenToLiving]}
      tone="persimmon"
      inquiryFor="healthcare"
      eyebrow="Healthcare & corporate housing · Salem, Oregon"
      title={
        <>
          Sleep well between shifts. <em>Work well between meetings.</em>
        </>
      }
      lede="Quiet, fully furnished month-to-month homes for travel nurses, clinicians, consultants and project teams working in Salem and the mid-Willamette Valley."
      art={<BambooMist seed={41} />}
      intro={
        <>
          <h2>Built for people who work hard.</h2>
          <p>
            Night shift means sleeping while the rest of the street is awake. Every Nestwell bedroom has blackout curtains, and our homes have real mattresses, a proper desk and fast WiFi for charting, calls and the occasional streaming night off.
          </p>
          <p>
            We’re close to Salem Health, Oregon State Hospital, state government offices and the clinics and businesses across the mid-valley. Month-to-month terms line up with 13-week contracts and project timelines, and extensions are easy.
          </p>
        </>
      }
      pointsTitle="Made for long assignments"
      points={[
        "Blackout curtains in every bedroom",
        "Desk, good chair and high-speed WiFi",
        "Month-to-month, fits 13-week contracts",
        "Utilities included, one simple monthly rate",
        "Stocked kitchen: skip the takeout",
        "Company or agency billing available",
      ]}
      stepsTitle="Book around your contract."
      steps={[
        { title: "Share your assignment", text: "Facility or office, start date and contract length." },
        { title: "Get a match", text: "We suggest the closest available home with photos and a monthly rate." },
        { title: "Arrive and rest", text: "Everything is set up. Extend month to month if your contract does." },
      ]}
      faqs={faqs}
    />
  );
}
