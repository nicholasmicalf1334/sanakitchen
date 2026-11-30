"use server";

import { subscribeToNewsletter } from "@/lib/shopify";

export type FormState = { status: "idle" | "success" | "error"; message?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function subscribe(_prev: FormState, formData: FormData): Promise<FormState> {
  // Hidden field that only bots fill in.
  if (formData.get("website")) return { status: "success" };

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL.test(email)) {
    return { status: "error", message: "Please enter a valid email address." };
  }
  try {
    await subscribeToNewsletter(email);
    return { status: "success" };
  } catch {
    return { status: "error", message: "We could not sign you up just now. Please try again." };
  }
}
