"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

const reasons = [
  { v: "insurance", label: "Insurance claim / displaced from my home" },
  { v: "relocating", label: "Relocating to Salem" },
  { v: "healthcare", label: "Travel nurse / healthcare assignment" },
  { v: "corporate", label: "Corporate or business stay" },
  { v: "other", label: "Something else" },
];

export function InquiryForm({ spaces }: { spaces: { slug: string; name: string }[] }) {
  const params = useSearchParams();
  const [reason, setReason] = useState(params.get("for") ?? "");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="form-done">
        <h2>Thank you. We’ve got it.</h2>
        <p>We’ll be in touch shortly, usually the same day. If you’re out of your home tonight and need help right away, please call us.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form__row">
        <label>
          Full name
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" required autoComplete="tel" />
        </label>
      </div>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        What brings you to Nestwell?
        <select name="reason" required value={reason} onChange={(e) => setReason(e.target.value)}>
          <option value="" disabled>
            Choose one
          </option>
          {reasons.map((r) => (
            <option key={r.v} value={r.v}>
              {r.label}
            </option>
          ))}
        </select>
      </label>

      {reason === "insurance" && (
        <div className="form__row">
          <label>
            <span>Insurance company <span className="opt">optional</span></span>
            <input name="insurer" />
          </label>
          <label>
            <span>Adjuster / placement co. <span className="opt">optional</span></span>
            <input name="adjuster" />
          </label>
        </div>
      )}

      <div className="form__row">
        <label>
          Move-in date
          <input name="moveIn" type="date" />
        </label>
        <label>
          How long?
          <select name="length" defaultValue="">
            <option value="">Not sure yet</option>
            <option>1–2 months</option>
            <option>3–4 months</option>
            <option>5–6 months</option>
            <option>6+ months</option>
          </select>
        </label>
      </div>
      <div className="form__row">
        <label>
          Who’s staying?
          <input name="household" placeholder="e.g. 2 adults, 2 kids" />
        </label>
        <label>
          Pets?
          <input name="pets" placeholder="e.g. 1 small dog" />
        </label>
      </div>
      <label>
        <span>Interested in a specific home? <span className="opt">optional</span></span>
        <select name="space" defaultValue={params.get("space") ?? ""}>
          <option value="">Any that fits</option>
          {spaces.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>Anything else? <span className="opt">optional</span></span>
        <textarea name="message" rows={4} placeholder="School or work area, accessibility needs, questions…" />
      </label>
      {/* honeypot for bots */}
      <input name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

      {state === "error" && <p className="form__error">{error}</p>}
      <button className="btn btn--wide" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send inquiry"}
      </button>
      <p className="form__fine">We only use your details to respond to your inquiry. No spam, ever.</p>
    </form>
  );
}
