import Link from "next/link";
import { Meadowlark } from "@/components/Art";

export default function NotFound() {
  return (
    <section className="section center">
      <div className="wrap narrow">
        <Meadowlark style={{ width: 140, margin: "0 auto 1rem", display: "block" }} />
        <h1>This page flew the nest.</h1>
        <p className="lede">Let’s get you back home.</p>
        <Link href="/" className="btn">Go to the homepage</Link>
      </div>
    </section>
  );
}
