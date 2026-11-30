"use client";

import { OPEN_EVENT } from "./CookieConsent";

// Footer link that reopens the cookie banner so visitors can change their choice.
export function CookieSettingsLink({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className={className}>
      Cookie Settings
    </button>
  );
}
