"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { budgets, projectTypes } from "@/lib/inquiryOptions";
import Arrow from "./Arrow";

type State = "idle" | "sending" | "sent" | "error";

/** Sends the inquiry to /api/inquiries, where it lands in the admin dashboard. */
export default function ContactForm() {
  const [type, setType] = useState<string>(projectTypes[0]);
  const [budget, setBudget] = useState<string>(budgets[4]);
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const pathname = usePathname();
  const doneRef = useRef<HTMLDivElement>(null);

  // The thank-you card is shorter than the form, so bring it into view instead of leaving the visitor at the footer.
  useEffect(() => {
    if (state === "sent") doneRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [state]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(fd), projectType: type, budget, page: pathname }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      form.reset();
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  };

  if (state === "sent") {
    return (
      <div className="form form-done" role="status" ref={doneRef}>
        <span className="form-done-ic" aria-hidden>✓</span>
        <h2>Thanks, your message is in.</h2>
        <p>I read every inquiry myself and usually reply within 24 hours.</p>
        <button type="button" className="btn btn--ghost" onClick={() => setState("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <fieldset>
        <legend>What do you need?</legend>
        <div className="chips">
          {projectTypes.map((t) => (
            <button type="button" key={t} className={t === type ? "on" : ""} aria-pressed={t === type} onClick={() => setType(t)}>
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="form-row">
        <label>
          <span>Your name</span>
          <input name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="Full name" />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@company.com" />
        </label>
      </div>

      <label>
        <span>WhatsApp (optional)</span>
        <input name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder="+92 300 1234567" />
      </label>

      {/* Honeypot for spam bots: hidden from people and screen readers */}
      <label className="hp" aria-hidden>
        <span>Website</span>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <fieldset>
        <legend>Budget</legend>
        <div className="chips">
          {budgets.map((b) => (
            <button type="button" key={b} className={b === budget ? "on" : ""} aria-pressed={b === budget} onClick={() => setBudget(b)}>
              {b}
            </button>
          ))}
        </div>
      </fieldset>

      <label>
        <span>About the project</span>
        <textarea name="message" rows={5} required minLength={10} maxLength={5000} placeholder="Your brand, where you are now and what you want to achieve." />
      </label>

      {state === "error" && (
        <p className="form-error" role="alert">
          {error} You can also email me at <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}

      <button className="btn btn--dark btn--lg" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send message"} <Arrow />
      </button>
    </form>
  );
}
