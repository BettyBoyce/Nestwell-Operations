import type { Metadata } from "next";
import { featured } from "@/content/spaces";
import { Landing } from "@/components/Landing";
import { PineIslands } from "@/components/Art";

export const metadata: Metadata = {
  title: "Furnished Month-to-Month Rentals for Relocating to Salem, OR",
  description:
    "Moving to Salem, Oregon? Nestwell offers fully furnished, fully stocked homes on month-to-month leases: utilities, WiFi, linens and kitchen included. Perfect while you house-hunt, wait to close, or build.",
  alternates: { canonical: "/relocating-to-salem" },
};

const faqs = [
  {
    q: "Do I need to sign a 12-month lease?",
    a: "No. Nestwell homes are rented month to month, typically 30 days minimum. Stay as long as you need while you find your permanent place.",
  },
  {
    q: "What's included in the rent?",
    a: "Furniture, a fully stocked kitchen, linens and towels, utilities, high-speed WiFi and laundry. Bring your clothes and you're set.",
  },
  {
    q: "We're waiting on a house to close. Can our stay flex?",
    a: "Yes. Closings slip all the time. Month-to-month terms mean you can extend without a penalty-filled lease break.",
  },
  {
    q: "Can you help us get to know Salem?",
    a: "Absolutely. We live here. Ask us about neighborhoods, schools, commutes and where to get good coffee.",
  },
];

export default function Relocating() {
  return (
    <Landing
      photos={[featured.kitchen, featured.gallery]}
      tone="sage"
      inquiryFor="relocating"
      eyebrow="Relocating to Salem, Oregon"
      title={
        <>
          New to Salem? <em>Start somewhere that already feels like home.</em>
        </>
      }
      lede="Fully furnished, fully stocked month-to-month homes for families and professionals moving to the Willamette Valley. No 12-month lease, no furniture to buy, no utilities to set up."
      art={<PineIslands seed={6} />}
      intro={
        <>
          <h2>Land first. Choose your forever place second.</h2>
          <p>
            Buying a house you’ve only seen on a screen, or signing a year-long lease in a neighborhood you don’t know yet, is a lot of pressure. A furnished month-to-month home gives you time to learn the city, find the right school, and make the right decision.
          </p>
          <p>
            Every Nestwell home is ready on day one: beds made, kitchen stocked, WiFi on. Your moving truck can go straight to storage (or arrive later), and you can still live normally.
          </p>
          <h3>Great for</h3>
          <ul>
            <li>Families relocating for a new job</li>
            <li>House-hunting, or waiting on a closing date</li>
            <li>Building a home in the valley</li>
            <li>Corporate relocations and project teams</li>
            <li>Between leases, or downsizing</li>
          </ul>
        </>
      }
      pointsTitle="Every stay includes"
      points={[
        "Month-to-month lease, 30-day minimum",
        "Fully furnished bedrooms and living spaces",
        "Stocked kitchen, linens and towels",
        "Utilities and high-speed WiFi included",
        "Laundry and a real workspace",
        "Local help from a Salem family",
      ]}
      stepsTitle="Simple from first message to move-in."
      steps={[
        { title: "Send your dates", text: "Tell us when you arrive, who's coming, and where you'll be working or going to school." },
        { title: "Pick your home", text: "We share what's available with photos and the monthly rate. No pressure, no long application." },
        { title: "Sign & settle in", text: "A simple month-to-month agreement, then keys. Everything is set up when you walk in." },
      ]}
      faqs={faqs}
    />
  );
}
