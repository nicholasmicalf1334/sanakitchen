"use server";

import { cookies } from "next/headers";
import {
  addCartLine,
  createCart,
  fetchCart,
  removeCartLine,
  updateCartLine,
  type Cart,
} from "@/lib/shopify";

const COOKIE = "sano_cart";

async function cartId() {
  return (await cookies()).get(COOKIE)?.value;
}

async function remember(cart: Cart) {
  (await cookies()).set(COOKIE, cart.id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return cart;
}

export async function getCart(): Promise<Cart | null> {
  const id = await cartId();
  if (!id) return null;
  const cart = await fetchCart(id);
  // Shopify drops carts after checkout or expiry; forget the stale id.
  if (!cart) (await cookies()).delete(COOKIE);
  return cart;
}

export async function addToCart(variantId: string, quantity: number): Promise<Cart> {
  const id = await cartId();
  const existing = id ? await fetchCart(id) : null;
  return remember(
    existing ? await addCartLine(existing.id, variantId, quantity) : await createCart(variantId, quantity),
  );
}

export async function setLineQuantity(lineId: string, quantity: number): Promise<Cart | null> {
  const id = await cartId();
  if (!id) return null;
  return quantity > 0 ? updateCartLine(id, lineId, quantity) : removeCartLine(id, lineId);
}
