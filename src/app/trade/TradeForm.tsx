"use client";

import { useActionState, useEffect } from "react";
import { sendTradeEnquiry, type TradeState } from "./actions";

const businessTypes = ["Restaurant", "Hotel", "Café or bar", "Catering", "Retail", "Other"];

const input =
  "mt-2 w-full border border-linen bg-ivory px-4 py-3 text-sm outline-none transition-colors focus:border-nero";

export function TradeForm() {
  const [state, action, pending] = useActionState<TradeState, FormData>(sendTradeEnquiry, {
    status: "idle",
  });

  // Without email sending configured, hand the enquiry to the visitor's mail app.
  useEffect(() => {
    if (state.mailto) window.location.href = state.mailto;
  }, [state.mailto]);

  if (state.status === "success" && !state.mailto) {
    return (
      <div className="bg-sage p-10 text-center" role="status">
        <h3 className="font-display text-3xl font-light">Thank you</h3>
        <p className="mt-3 text-muted">We have received your enquiry and will reply within two working days.</p>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-6 sm:grid-cols-2">
      <label className="text-sm">
        Full name *
        <input name="name" required autoComplete="name" className={input} />
      </label>
      <label className="text-sm">
        Business name *
        <input name="business" required autoComplete="organization" className={input} />
      </label>
      <label className="text-sm">
        Type of business
        <select name="type" className={input} defaultValue="">
          <option value="" disabled>
            Please select
          </option>
          {businessTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="text-sm">
        Estimated quantity
        <input name="quantity" placeholder="e.g. 20 frying pans" className={input} />
      </label>
      <label className="text-sm">
        Email *
        <input name="email" type="email" required autoComplete="email" className={input} />
      </label>
      <label className="text-sm">
        Phone
        <input name="phone" type="tel" autoComplete="tel" className={input} />
      </label>
      <label className="text-sm sm:col-span-2">
        Your enquiry *
        <textarea name="message" required rows={5} className={input} />
      </label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="sm:col-span-2">
        {state.status === "error" && (
          <p className="mb-4 text-sm text-red-800" role="alert">
            {state.message}
          </p>
        )}
        <button type="submit" disabled={pending} className="btn btn-solid">
          {pending ? "Sending…" : "Send Enquiry"}
        </button>
      </div>
    </form>
  );
}
