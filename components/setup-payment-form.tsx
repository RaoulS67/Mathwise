"use client";

import { useSearchParams } from "next/navigation";

export function SetupPaymentForm() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name") ?? "";
  const email = searchParams.get("email") ?? "";

  return (
    <form
      id="setup-form"
      action="https://mathwise-setup.raoul-sohal.workers.dev"
      method="POST"
    >
      <h1>Set up payment details</h1>
      <p className="description">
        Save a card or bank account for lessons after the free trial. Stripe
        hosts the next page, and we never see your full card or account number.
      </p>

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
            defaultValue={name}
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
            defaultValue={email}
          />
        </div>
      </div>

      <button type="submit">Continue to Stripe</button>
      <p className="fine-print">
        The trial lesson is free. After that, lessons are $50, $60, or $70
        depending on year level. Email info@mathwise.com.au to change or cancel
        these details.
      </p>
    </form>
  );
}
