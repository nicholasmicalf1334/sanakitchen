"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState, useSyncExternalStore } from "react";

const KEY = "sano-cookie-consent";
export const OPEN_EVENT = "sano:cookie-settings";
const CHANGE_EVENT = "sano:cookie-consent-change";

type Choice = "granted" | "denied";

function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

// Analytics (Google Analytics 4, Meta Pixel) load only after the visitor accepts.
// Renders nothing when no analytics IDs are configured.
export function CookieConsent({ gaId, pixelId }: { gaId?: string; pixelId?: string }) {
  // "pending" on the server and first render, so the banner never flashes.
  const choice = useSyncExternalStore<Choice | null | "pending">(subscribe, readChoice, () => "pending");
  const [reopened, setReopened] = useState(false);
  const open = choice === null || reopened;

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  if (!gaId && !pixelId) return null;

  const decide = (next: Choice) => {
    try {
      localStorage.setItem(KEY, next);
    } catch {}
    setReopened(false);
    window.dispatchEvent(new Event(CHANGE_EVENT));
    // Scripts already running can't be unloaded; a reload stops them.
    if (choice === "granted" && next === "denied") window.location.reload();
  };

  return (
    <>
      {choice === "granted" && gaId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {choice === "granted" && pixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`}
        </Script>
      )}

      {open && (
        <div
          role="dialog"
          aria-label="Cookie preferences"
          className="animate-rise fixed inset-x-4 bottom-4 z-40 mx-auto max-w-3xl border border-linen bg-ivory p-6 shadow-2xl sm:p-8"
        >
          <p className="font-display text-2xl font-light">Your Privacy</p>
          <p className="mt-3 text-sm leading-6 text-muted">
            We use essential cookies to run the shop and your bag. With your
            consent, we also use analytics cookies to understand how our site is
            used and improve it. Read more in our{" "}
            <Link href="/privacy" className="underline underline-offset-2">Privacy Policy</Link>.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => decide("granted")} className="btn btn-solid min-w-0 sm:min-w-48">
              Accept
            </button>
            <button onClick={() => decide("denied")} className="btn btn-outline min-w-0 sm:min-w-48">
              Essential Only
            </button>
          </div>
        </div>
      )}
    </>
  );
}
