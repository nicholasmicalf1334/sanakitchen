"use server";

import { shop } from "@/lib/shop";

export type TradeState = {
  status: "idle" | "success" | "error";
  message?: string;
  // When email sending isn't configured, the client opens this mailto link instead.
  mailto?: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELDS = ["name", "business", "type", "email", "phone", "quantity", "message"] as const;

export async function sendTradeEnquiry(_prev: TradeState, formData: FormData): Promise<TradeState> {
  if (formData.get("website")) return { status: "success" };

  const data = Object.fromEntries(
    FIELDS.map((f) => [f, String(formData.get(f) ?? "").trim().slice(0, 2000)]),
  ) as Record<(typeof FIELDS)[number], string>;

  if (!data.name || !data.business || !data.message || !EMAIL.test(data.email)) {
    return { status: "error", message: "Please complete your name, business, email and message." };
  }

  const subject = `Trade enquiry: ${data.business}`;
  const text = [
    `Name: ${data.name}`,
    `Business: ${data.business}`,
    `Type: ${data.type || "-"}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "-"}`,
    `Estimated quantity: ${data.quantity || "-"}`,
    "",
    data.message,
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!apiKey || !from) {
    return {
      status: "success",
      mailto: `mailto:${shop.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`,
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: shop.email, reply_to: data.email, subject, text }),
    });
    if (!res.ok) throw new Error(String(res.status));
    return { status: "success" };
  } catch {
    return { status: "error", message: `We could not send your enquiry. Please email us at ${shop.email}.` };
  }
}
