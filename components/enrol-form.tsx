"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";

const PLANS: Record<string, string> = {
  primary: "Primary School",
  "high-school": "High School",
  hsc: "HSC",
};

export function EnrolForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const searchParams = useSearchParams();
  const planKey = searchParams.get("plan");
  const planLabel = planKey && PLANS[planKey] ? PLANS[planKey] : "";

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const next = form.querySelector<HTMLInputElement>('[name="_next"]');
    if (next) {
      next.value = new URL("/thanks", window.location.href).href;
    }
  }, []);

  return (
    <form
      ref={formRef}
      id="enrol-form"
      action="https://formspree.io/f/mvgqnvdn"
      method="POST"
    >
      <h1>Book a free trial</h1>
      <p className="description">
        Tell us a little about your child and we’ll match a tutor, then lock in
        the free diagnostic lesson — online or in person on the North Shore.
      </p>
      {planLabel ? (
        <p id="plan-note" className="plan-note">
          Booking a {planLabel} free trial.
        </p>
      ) : (
        <p id="plan-note" className="plan-note" hidden></p>
      )}

      <input type="hidden" name="_subject" value="Free trial booking" />
      <input
        type="hidden"
        name="_next"
        defaultValue="https://mathwise.com.au/thanks"
      />
      <input type="hidden" id="plan" name="plan" value={planLabel} />
      <input
        type="text"
        name="_gotcha"
        className="hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Parent or guardian name"
            autoComplete="name"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="phone">Phone</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="04xx xxx xxx"
          autoComplete="tel"
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="child">Child’s first name</label>
          <input
            id="child"
            name="child"
            type="text"
            placeholder="e.g. William"
            autoComplete="off"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="year">Year level</label>
          <select id="year" name="year" required defaultValue="">
            <option value="" disabled>
              Select year
            </option>
            <optgroup label="Primary · $50 / session">
              <option value="Year 3">Year 3</option>
              <option value="Year 4">Year 4</option>
              <option value="Year 5">Year 5</option>
              <option value="Year 6">Year 6</option>
            </optgroup>
            <optgroup label="High School · $60 / session">
              <option value="Year 7">Year 7</option>
              <option value="Year 8">Year 8</option>
              <option value="Year 9">Year 9</option>
              <option value="Year 10">Year 10</option>
            </optgroup>
            <optgroup label="HSC · $70 / session">
              <option value="Year 11">Year 11</option>
              <option value="Year 12">Year 12</option>
            </optgroup>
          </select>
        </div>
      </div>

      <fieldset className="form-group choice-group">
        <legend>Session type</legend>
        <div className="choice-row">
          <label className="choice">
            <input type="radio" name="session" value="Online" required />
            <span>Online</span>
          </label>
          <label className="choice">
            <input type="radio" name="session" value="In person" required />
            <span>In person</span>
          </label>
          <label className="choice">
            <input type="radio" name="session" value="Either" required />
            <span>Either</span>
          </label>
        </div>
      </fieldset>

      <div className="form-group">
        <label htmlFor="suburb">
          Suburb or nearest station <span className="optional">(optional)</span>
        </label>
        <input
          id="suburb"
          name="suburb"
          type="text"
          placeholder="e.g. Lindfield"
          autoComplete="address-level2"
        />
      </div>

      <div className="form-group">
        <label htmlFor="times">Preferred days or times</label>
        <input
          id="times"
          name="times"
          type="text"
          placeholder="e.g. weekday afternoons, Saturday morning"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="message">
          Anything we should know? <span className="optional">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Topics they’re finding hard, school assessments coming up, Extension maths, etc."
        ></textarea>
      </div>

      <ol className="next-steps">
        <li>You send this form</li>
        <li>We match a tutor to your child</li>
        <li>We book the free diagnostic trial</li>
      </ol>

      <button type="submit">Book free trial</button>
      <p className="fine-print">
        You’ll receive a confirmation email after submitting. No payment on this
        form — we arrange that separately.
      </p>
    </form>
  );
}
