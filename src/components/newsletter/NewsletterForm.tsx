"use client";

import Link from "next/link";
import { useActionState } from "react";
import { subscribe, type FormState } from "@/app/newsletter/actions";

export function NewsletterForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(subscribe, { status: "idle" });

  if (state.status === "success") {
    return (
      <p className="font-display text-2xl font-light italic" role="status">
        Welcome to Sana Kitchen. Your welcome code is on its way to your inbox.
      </p>
    );
  }

  return (
    <form action={action} className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          className="min-h-13 flex-1 border border-nero/30 bg-ivory px-5 text-sm outline-none transition-colors placeholder:text-muted focus:border-nero"
        />
        {/* Honeypot: hidden from people, filled in by bots. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button type="submit" disabled={pending} className="btn btn-solid min-w-0 sm:min-w-48">
          {pending ? "Joining…" : "Subscribe"}
        </button>
      </div>
      {state.status === "error" && (
        <p className="mt-3 text-sm text-red-800" role="alert">
          {state.message}
        </p>
      )}
      <p className="mt-4 text-xs leading-5 text-muted">
        By subscribing you agree to receive emails from Sana Kitchen. Unsubscribe
        at any time. See our <Link href="/privacy" className="underline underline-offset-2">Privacy Policy</Link>.
      </p>
    </form>
  );
}
